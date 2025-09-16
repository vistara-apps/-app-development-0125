import React from 'react';

const ToneSelector = ({ selectedTone, onToneChange }) => {
  const tones = [
    { id: 'adventurous', name: 'Adventurous', description: 'Bold and exciting narratives' },
    { id: 'mysterious', name: 'Mysterious', description: 'Suspenseful and enigmatic' },
    { id: 'romantic', name: 'Romantic', description: 'Heartwarming and emotional' },
    { id: 'dark', name: 'Dark', description: 'Intense and dramatic' },
    { id: 'whimsical', name: 'Whimsical', description: 'Light and playful' },
    { id: 'melancholic', name: 'Melancholic', description: 'Reflective and bittersweet' },
    { id: 'comedic', name: 'Comedic', description: 'Humorous and entertaining' },
    { id: 'epic', name: 'Epic', description: 'Grand and heroic' }
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-text mb-4">Story Tone & Mood</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {tones.map((tone) => (
          <button
            key={tone.id}
            onClick={() => onToneChange(tone.id)}
            className={`p-3 rounded-lg border text-center transition-all duration-200 ${
              selectedTone === tone.id
                ? 'border-primary bg-primary/5'
                : 'border-warm-200 hover:border-warm-300'
            }`}
          >
            <div className={`font-medium mb-1 ${
              selectedTone === tone.id ? 'text-primary' : 'text-text'
            }`}>
              {tone.name}
            </div>
            <div className="text-xs text-warm-600">
              {tone.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ToneSelector;