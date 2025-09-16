import React, { useState } from 'react';
import { RefreshCw, Download, Share, Copy, BookOpen, Sparkles } from 'lucide-react';

const ResultDisplay = ({ story, loading, onRefresh, canRefresh }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(story);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([story], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'generated-story.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Generated Story',
          text: story
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      handleCopy();
    }
  };

  if (!story && !loading) {
    return (
      <div className="card p-8 text-center">
        <div className="bg-gradient-to-br from-warm-100 to-warm-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-8 h-8 text-warm-600" />
        </div>
        <h3 className="text-lg font-semibold text-text mb-2">Ready to Create</h3>
        <p className="text-warm-600">
          Fill out the form and click "Generate Story" to see your AI-powered narrative come to life!
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      {/* Header */}
      <div className="p-6 border-b border-warm-200">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text">Generated Story</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={onRefresh}
              disabled={!canRefresh}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                canRefresh
                  ? 'text-warm-600 hover:bg-warm-100'
                  : 'text-warm-400 cursor-not-allowed'
              }`}
              title="Generate new version"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            {story && (
              <>
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg text-warm-600 hover:bg-warm-100 transition-colors duration-200"
                  title={copied ? 'Copied!' : 'Copy to clipboard'}
                >
                  <Copy className={`w-5 h-5 ${copied ? 'text-green-600' : ''}`} />
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2 rounded-lg text-warm-600 hover:bg-warm-100 transition-colors duration-200"
                  title="Download as text file"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 rounded-lg text-warm-600 hover:bg-warm-100 transition-colors duration-200"
                  title="Share story"
                >
                  <Share className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="bg-gradient-to-br from-warm-400 to-warm-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <p className="text-warm-600 animate-pulse">
              Creating your story...
            </p>
          </div>
        ) : story ? (
          <div className="prose prose-warm max-w-none">
            <div className="text-text leading-relaxed whitespace-pre-wrap">
              {story}
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer */}
      {story && !loading && (
        <div className="p-4 bg-warm-50 border-t border-warm-200 text-center">
          <p className="text-sm text-warm-600">
            Word count: <span className="font-medium">{story.split(' ').length}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;