from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class AnalysisResult(db.Model):
    __tablename__ = 'analysis_results'
    
    id = db.Column(db.Integer, primary_key=True)
    filename = db.Column(db.String(255), nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Classification Results
    stutter_present = db.Column(db.Boolean, default=False)
    disfluency_type = db.Column(db.String(100)) # Dominant type
    confidence_score = db.Column(db.Float)
    
    # JSON strings or separate tables for detailed breakdown if needed
    # For simplicity, we'll store the summary as a string or use columns for common types
    repetition_count = db.Column(db.Integer, default=0)
    prolongation_count = db.Column(db.Integer, default=0)
    block_count = db.Column(db.Integer, default=0)
    
    def to_dict(self):
        return {
            "id": self.id,
            "filename": self.filename,
            "timestamp": self.timestamp.isoformat(),
            "stutter_present": self.stutter_present,
            "disfluency_type": self.disfluency_type,
            "confidence_score": self.confidence_score,
            "breakdown": {
                "repetition": self.repetition_count,
                "prolongation": self.prolongation_count,
                "block": self.block_count
            }
        }

def init_db(app):
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///stuttering_logs.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    db.init_app(app)
    with app.app_context():
        db.create_all()
