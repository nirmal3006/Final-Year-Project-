import librosa
import numpy as np
import os

class AudioProcessor:
    def __init__(self, sample_rate=16000):
        self.sample_rate = sample_rate

    def preprocess(self, audio_path):
        """
        Load, normalize, remove silence, and perform basic spectral subtraction.
        """
        # Load audio
        y, sr = librosa.load(audio_path, sr=self.sample_rate)
        
        # 1. Noise Reduction: Simple Spectral Subtraction (simplified)
        # We assume the first 0.1s is noise
        noise_part = y[:int(0.1 * sr)]
        if len(noise_part) > 0:
            noise_mean = np.mean(np.abs(librosa.stft(noise_part)), axis=1)
            # Subtract noise mean from STFT of full signal
            stft = librosa.stft(y)
            magnitude = np.abs(stft)
            phase = np.angle(stft)
            magnitude_clean = np.maximum(magnitude - noise_mean[:, np.newaxis], 0.0)
            y = librosa.istft(magnitude_clean * np.exp(1j * phase))

        # 2. Silence Removal (Trimming)
        y, _ = librosa.effects.trim(y, top_db=20)
        
        # 3. Normalization
        if len(y) > 0:
            y = librosa.util.normalize(y)
        
        return y, sr

    def extract_features(self, audio_path):
        """
        Extract MFCC, Spectral Centroid, and Roll-off features.
        """
        y, sr = self.preprocess(audio_path)
        
        if len(y) == 0:
            return np.zeros((1, 120)) # Fallback for empty/too-short audio

        # MFCC
        mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=40)
        # Spectral features for more context
        spectral_centroid = librosa.feature.spectral_centroid(y=y, sr=sr)
        spectral_rolloff = librosa.feature.spectral_rolloff(y=y, sr=sr)
        
        # Delta features
        mfcc_delta = librosa.feature.delta(mfccs)
        mfcc_delta2 = librosa.feature.delta(mfccs, order=2)
        
        # Combine all features
        # Shape: (Features, Time) -> (Features, Time)
        combined = np.vstack([
            mfccs, 
            mfcc_delta, 
            mfcc_delta2
        ])
        
        return combined.T # (Time, Features)

    def segment_audio(self, y, sr, segment_length_sec=2.0):
        """
        Segments audio into fixed-length frames.
        """
        frame_size = int(segment_length_sec * sr)
        segments = []
        for i in range(0, len(y), frame_size):
            segment = y[i:i + frame_size]
            if len(segment) == frame_size:
                segments.append(segment)
        return np.array(segments)
