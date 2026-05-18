# Stuttering Detection in Speech Signals

An automated speech fluency diagnostic system using deep learning.

## Features
- **CNN-BiLSTM-Attention Model**: Analyzes spectral and temporal patterns in speech.
- **Advanced Preprocessing**: Spectral noise reduction, silence removal, and signal normalization.
- **Premium Dashboard**: Real-time analysis visualization, disfluency breakdown (Repetitions, Blocks, Prolongations), and history tracking.
- **SQL Logging**: Automatic storage of analysis results for monitoring.

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.8+
- Node.js & npm

### 2. Backend Setup (Flask)
```bash
cd server
pip install -r requirements.txt
python app.py
```
The API will run on `http://localhost:5000`.

### 3. Frontend Setup (React)
```bash
cd client
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

### 4. Testing (Synthetic Samples)
If you don't have stuttering speech samples ready, you can generate synthetic ones for testing the pipeline:
```bash
python data/generate_samples.py
```
This will create sample files in the `samples/` directory.

## 🛠️ Architecture
- **Feature Extraction**: Mel Frequency Cepstral Coefficients (MFCC) + Deltas.
- **Sequence Modeling**: Bidirectional LSTM to capture temporal context.
- **Attention Layer**: Focuses on specific segments likely to contain disfluencies.
- **Classification**: Softmax layer outputting disfluency categories.
