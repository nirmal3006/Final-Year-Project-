import os
import numpy as np
from scipy.io import wavfile

def generate_synthetic_stutter(filename, duration=5.0, sr=16000):
    """
    Generates a synthetic audio wave with a 'stutter-like' repetition pattern
    for testing the pipeline.
    """
    print(f"Generating synthetic stutter sample: {filename}")
    t = np.linspace(0, duration, int(sr * duration))
    
    # Base frequency (e.g., a simple hum)
    wave = 0.5 * np.sin(2 * np.pi * 440 * t)
    
    # Introduce repetitions (stuttering-like interruptions)
    # Repetition at 1.0s, 1.2s, 1.4s
    for start in [1.0, 1.2, 1.4]:
        idx = int(start * sr)
        wave[idx:idx + int(0.15 * sr)] = wave[idx:idx + int(0.15 * sr)] * 2.0 # Spike
        
    # Introduce prolonged silence (block) at 3.0s
    wave[int(3.0 * sr):int(3.5 * sr)] = 0.0
    
    # Save as WAV
    wavfile.write(filename, sr, wave.astype(np.float32))
    print("Done.")

def main():
    data_dir = os.path.join(os.getcwd(), 'samples')
    if not os.path.exists(data_dir):
        os.makedirs(data_dir)
        
    generate_synthetic_stutter(os.path.join(data_dir, 'stutter_sample_1.wav'))
    generate_synthetic_stutter(os.path.join(data_dir, 'fluent_sample.wav'), duration=3.0)

if __name__ == "__main__":
    main()
