from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import uuid
import numpy as np
from utils.processor import AudioProcessor
from models.model import build_stuttering_model
from models.database import db, init_db, AnalysisResult

app = Flask(__name__)
CORS(app)

# Database Setup
init_db(app)

UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Initialize processor and model
processor = AudioProcessor()

# Note: In a production app, we would load weights here.
# For now, we build the architecture with random weights to demonstrate the pipeline.
# Assume input shape of (1000 frames, 120 features) for a typical 2-4 second segment
MODEL_INPUT_SHAPE = (100, 120) 
model = build_stuttering_model(MODEL_INPUT_SHAPE)

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "Stuttering Detection API is running"})

@app.route('/api/analyze', methods=['POST'])
def analyze_speech():
    if 'audio' not in request.files:
        return jsonify({"error": "No audio file provided"}), 400
    
    audio_file = request.files['audio']
    if audio_file.filename == '':
        return jsonify({"error": "Empty filename"}), 400
    
    filename = f"{uuid.uuid4()}_{audio_file.filename}"
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    audio_file.save(filepath)
    
    try:
        # 1. Preprocess & Extract Features
        features = processor.extract_features(filepath)
        
        # 2. Reshape features for the model (simplified padding/truncating for demo)
        if features.shape[0] < MODEL_INPUT_SHAPE[0]:
            # Pad
            pad_width = MODEL_INPUT_SHAPE[0] - features.shape[0]
            features = np.pad(features, ((0, pad_width), (0, 0)), mode='constant')
        else:
            # Truncate
            features = features[:MODEL_INPUT_SHAPE[0], :]
            
        # Model Inference
        # Add batch dimension
        input_data = np.expand_dims(features, axis=0)
        prediction = model.predict(input_data)[0] # First batch result
        
        # Mapping (index -> label)
        labels = ["Fluent", "Repetition", "Prolongation", "Block", "Interjection"]
        max_idx = np.argmax(prediction)
        dominant_type = labels[max_idx]
        confidence = float(np.max(prediction))
        is_stuttered = max_idx != 0 # 0 is Fluent
        
        # 3. Log to Database
        log_entry = AnalysisResult(
            filename=audio_file.filename,
            stutter_present=is_stuttered,
            disfluency_type=dominant_type,
            confidence_score=confidence,
            repetition_count=1 if max_idx == 1 else 0,
            prolongation_count=1 if max_idx == 2 else 0,
            block_count=1 if max_idx == 3 else 0
        )
        db.session.add(log_entry)
        db.session.commit()
        
        return jsonify({
            "status": "success",
            "filename": audio_file.filename,
            "result": {
                "is_stuttered": is_stuttered,
                "disfluency_type": dominant_type,
                "confidence": confidence,
                "breakdown": log_entry.to_dict()["breakdown"]
            }
        })
    
    except Exception as e:
        print(f"Error during analysis: {e}")
        return jsonify({"error": str(e)}), 500
    finally:
        # Clean up if needed
        # os.remove(filepath)
        pass

@app.route('/api/history', methods=['GET'])
def get_history():
    results = AnalysisResult.query.order_by(AnalysisResult.timestamp.desc()).limit(10).all()
    return jsonify([r.to_dict() for r in results])

if __name__ == '__main__':
    app.run(debug=True, port=5000)
