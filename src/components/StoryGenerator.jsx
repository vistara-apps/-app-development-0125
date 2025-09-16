import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import CharacterForm from './forms/CharacterForm';
import ToneSelector from './forms/ToneSelector';
import ResultDisplay from './ResultDisplay';
import { generateStory } from '../utils/storyGenerator';
import { Sparkles, RefreshCw, Download, Share } from 'lucide-react';

const StoryGenerator = () => {
  const { user, useGeneration, useCredit } = useUser();
  const [loading, setLoading] = useState(false);
  const [generatedStory, setGeneratedStory] = useState('');
  const [selectedFeature, setSelectedFeature] = useState('character');
  const [formData, setFormData] = useState({
    character: {
      name: '',
      age: '',
      traits: '',
      backstory: '',
      motivation: ''
    },
    tone: 'adventurous',
    prompt: '',
    length: 'medium'
  });

  const features = [
    { id: 'character', name: 'Character-Driven Story', premium: false },
    { id: 'mood', name: 'Mood & Tone Adaptive', premium: false },
    { id: 'plot', name: 'Plot Expansion', premium: true },
    { id: 'snippet', name: 'Narrative Snippets', premium: true }
  ];

  const canGenerate = () => {
    if (user.subscriptionStatus === 'premium') return true;
    if (features.find(f => f.id === selectedFeature)?.premium) {
      return user.credits > 0;
    }
    return user.dailyGenerations < user.maxDailyGenerations;
  };

  const handleGenerate = async () => {
    if (!canGenerate()) return;

    const isPremiumFeature = features.find(f => f.id === selectedFeature)?.premium;
    
    if (user.subscriptionStatus !== 'premium') {
      if (isPremiumFeature) {
        if (!useCredit()) {
          alert('Not enough credits for this premium feature!');
          return;
        }
      } else {
        if (!useGeneration()) {
          alert('Daily generation limit reached!');
          return;
        }
      }
    }

    setLoading(true);
    try {
      const story = await generateStory(selectedFeature, formData);
      setGeneratedStory(story);
    } catch (error) {
      console.error('Story generation failed:', error);
      alert('Failed to generate story. Please try again.');
    }
    setLoading(false);
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCharacterChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      character: {
        ...prev.character,
        [field]: value
      }
    }));
  };

  const renderFeatureForm = () => {
    switch (selectedFeature) {
      case 'character':
        return (
          <CharacterForm 
            character={formData.character}
            onChange={handleCharacterChange}
          />
        );
      case 'mood':
      case 'plot':
      case 'snippet':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Story Prompt
              </label>
              <textarea
                value={formData.prompt}
                onChange={(e) => handleFormChange('prompt', e.target.value)}
                placeholder="Describe your story idea, setting, or scene..."
                className="textarea-field h-32"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
          Generate Your Story
        </h1>
        <p className="text-lg text-warm-600 max-w-2xl mx-auto">
          Choose a feature and customize your preferences to create unique, AI-powered narratives
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          {/* Feature Selection */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text mb-4">Choose Feature</h2>
            <div className="grid gap-3">
              {features.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() => setSelectedFeature(feature.id)}
                  className={`p-4 rounded-lg border text-left transition-all duration-200 ${
                    selectedFeature === feature.id
                      ? 'border-primary bg-primary/5'
                      : 'border-warm-200 hover:border-warm-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-text">{feature.name}</span>
                    {feature.premium && (
                      <span className="bg-accent text-white text-xs px-2 py-1 rounded-full">
                        Premium
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Feature-specific Form */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text mb-4">
              {features.find(f => f.id === selectedFeature)?.name} Details
            </h2>
            {renderFeatureForm()}
          </div>

          {/* Tone Selector */}
          <div className="card p-6">
            <ToneSelector 
              selectedTone={formData.tone}
              onToneChange={(tone) => handleFormChange('tone', tone)}
            />
          </div>

          {/* Length Selector */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text mb-4">Story Length</h3>
            <div className="grid grid-cols-3 gap-3">
              {['short', 'medium', 'long'].map((length) => (
                <button
                  key={length}
                  onClick={() => handleFormChange('length', length)}
                  className={`p-3 rounded-lg border text-center transition-all duration-200 ${
                    formData.length === length
                      ? 'border-primary bg-primary/5 text-primary font-medium'
                      : 'border-warm-200 hover:border-warm-300 text-text'
                  }`}
                >
                  {length.charAt(0).toUpperCase() + length.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !canGenerate()}
            className={`w-full flex items-center justify-center space-x-2 py-4 rounded-lg font-medium transition-all duration-200 ${
              canGenerate() && !loading
                ? 'btn-primary hover:shadow-lg transform hover:-translate-y-1'
                : 'bg-warm-200 text-warm-500 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Story</span>
              </>
            )}
          </button>

          {!canGenerate() && (
            <div className="text-center text-sm text-warm-600">
              {user.subscriptionStatus === 'free' && features.find(f => f.id === selectedFeature)?.premium
                ? 'Requires credits or premium subscription'
                : 'Daily generation limit reached'
              }
            </div>
          )}
        </div>

        {/* Result Section */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ResultDisplay 
            story={generatedStory}
            loading={loading}
            onRefresh={handleGenerate}
            canRefresh={canGenerate() && !loading}
          />
        </div>
      </div>
    </div>
  );
};

export default StoryGenerator;