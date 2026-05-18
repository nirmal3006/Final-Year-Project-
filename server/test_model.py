import sys
import os

# Add the current directory to sys.path to import local modules
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from models.model import build_stuttering_model
import tensorflow as tf

def test_model():
    print("Testing Model Architecture...")
    # 100 time steps, 120 features (MFCC + Delta + Delta-Delta)
    input_shape = (100, 120)
    try:
        model = build_stuttering_model(input_shape)
        model.summary()
        print("\n[SUCCESS] Model architecture built successfully.")
        
        # Test with dummy data
        dummy_input = tf.random.normal((1, 100, 120))
        prediction = model.predict(dummy_input)
        print(f"Dummy Prediction Shape: {prediction.shape}")
        print("Prediction (probabilities):", prediction)
        
    except Exception as e:
        print(f"\n[ERROR] Failed to build model: {e}")

if __name__ == "__main__":
    test_model()
