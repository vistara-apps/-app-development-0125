import React from 'react';

const CharacterForm = ({ character, onChange }) => {
  const fields = [
    { key: 'name', label: 'Character Name', placeholder: 'Enter character name...', type: 'input' },
    { key: 'age', label: 'Age', placeholder: 'Enter age or age range...', type: 'input' },
    { key: 'traits', label: 'Personality Traits', placeholder: 'Describe key personality traits...', type: 'textarea' },
    { key: 'backstory', label: 'Backstory', placeholder: 'Brief background story...', type: 'textarea' },
    { key: 'motivation', label: 'Motivation', placeholder: 'What drives this character?...', type: 'textarea' }
  ];

  return (
    <div className="space-y-6">
      {fields.map((field) => (
        <div key={field.key}>
          <label className="block text-sm font-medium text-text mb-2">
            {field.label}
          </label>
          {field.type === 'input' ? (
            <input
              type="text"
              value={character[field.key]}
              onChange={(e) => onChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className="input-field"
            />
          ) : (
            <textarea
              value={character[field.key]}
              onChange={(e) => onChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className="textarea-field h-24"
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default CharacterForm;