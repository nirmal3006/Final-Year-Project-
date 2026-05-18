import tensorflow as tf
from tensorflow.keras import layers, models

def build_stuttering_model(input_shape, num_classes=5):
    """
    Builds a CNN-BiLSTM model with an Attention mechanism.
    
    input_shape: (Time_steps, Features)
    num_classes: e.g., 5 (Fluent, Repetition, Prolongation, Block, Interjection)
    """
    
    inputs = layers.Input(shape=input_shape)
    
    # 1. CNN Feature Learning
    # Reshape for 2D Conv if input is (Time, Features, 1) or use 1D Conv
    x = layers.Reshape((input_shape[0], input_shape[1], 1))(inputs)
    
    x = layers.Conv2D(32, (3, 3), activation='relu', padding='same')(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D((2, 2))(x)
    
    x = layers.Conv2D(64, (3, 3), activation='relu', padding='same')(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D((2, 2))(x)
    
    # Flatten Conv features for LSTM
    # We want to keep the temporal dimension (Time)
    # Shape after pooling: (Time/4, Features/4, 64)
    # New shape: (Time/4, (Features/4) * 64)
    new_shape = (x.shape[1], x.shape[2] * x.shape[3])
    x = layers.Reshape(new_shape)(x)
    
    # 2. Sequence Modeling using Bi-LSTM
    x = layers.Bidirectional(layers.LSTM(128, return_sequences=True))(x)
    x = layers.Bidirectional(layers.LSTM(64, return_sequences=True))(x)
    
    # 3. Attention Mechanism
    # Simple self-attention
    query = layers.Dense(128)(x)
    value = layers.Dense(128)(x)
    attention = layers.Attention()([query, value])
    
    # Global context + Attention
    x = layers.GlobalAveragePooling1D()(attention)
    
    # 4. Classification
    x = layers.Dense(64, activation='relu')(x)
    x = layers.Dropout(0.3)(x)
    outputs = layers.Dense(num_classes, activation='softmax')(x)
    
    model = models.Model(inputs=inputs, outputs=outputs)
    model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
    
    return model

if __name__ == "__main__":
    # Example usage/check
    # Suppose we have 100 time frames and 120 features (40 MFCC + 40 Delta + 40 Delta-Delta)
    model = build_stuttering_model((100, 120))
    model.summary()
