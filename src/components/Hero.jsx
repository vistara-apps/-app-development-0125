import React from 'react';
import { Sparkles, PenTool, BookOpen, Users } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  const features = [
    {
      icon: PenTool,
      title: 'Character-Driven Stories',
      description: 'Create compelling characters and watch their stories unfold'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Generation',
      description: 'Advanced AI generates unique narratives tailored to your vision'
    },
    {
      icon: BookOpen,
      title: 'Multiple Formats',
      description: 'From short snippets to full story outlines and plot expansions'
    },
    {
      icon: Users,
      title: 'Collaborative Tools',
      description: 'Share and refine your stories with built-in editing features'
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-warm-50 via-warm-100 to-warm-200" />
      
      {/* Hero content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          {/* Hero badge */}
          <div className="inline-flex items-center space-x-2 bg-surface/80 backdrop-blur-sm px-4 py-2 rounded-full border border-warm-200 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-warm-600" />
            <span className="text-sm font-medium text-warm-700">Powered by Advanced AI</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-6 animate-slide-up">
            Craft Compelling
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-warm-600 to-warm-800">
              Narratives
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-warm-700 max-w-3xl mx-auto mb-10 leading-relaxed animate-slide-up">
            Unleash your creativity with AI-powered story generation. From character development to plot twists, 
            create unique narratives that captivate your audience.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up">
            <button 
              onClick={onGetStarted}
              className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              Start Creating Stories
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              View Examples
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-text mb-2">10K+</div>
              <div className="text-warm-600">Stories Generated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-text mb-2">500+</div>
              <div className="text-warm-600">Active Writers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-text mb-2">98%</div>
              <div className="text-warm-600">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-text mb-2">24/7</div>
              <div className="text-warm-600">AI Availability</div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.title}
                className="card p-6 text-center hover:shadow-lg transition-shadow duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-br from-warm-400 to-warm-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-3">{feature.title}</h3>
                <p className="text-warm-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Hero;