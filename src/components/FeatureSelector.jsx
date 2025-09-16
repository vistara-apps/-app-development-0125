import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Crown, Zap, Users, Check } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const FeatureSelector = ({ isPreview = false }) => {
  const { user, upgradeToPremium, addCredits } = useUser();
  const { createSession } = usePaymentContext();
  const [loading, setLoading] = useState(null);

  const handlePurchase = async (type, amount = null) => {
    setLoading(type);
    try {
      if (type === 'premium') {
        await createSession("$7.00");
        upgradeToPremium();
        alert('Successfully upgraded to Premium!');
      } else if (type === 'credits') {
        await createSession("$0.50");
        addCredits(amount || 1);
        alert(`Successfully purchased ${amount || 1} credits!`);
      }
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
    setLoading(null);
  };

  const features = [
    {
      name: 'Free Tier',
      price: 'Free',
      description: 'Perfect for getting started',
      features: [
        '5 generations per day',
        'Character-driven stories',
        'Basic tone selection',
        'Story length options',
        'Text export'
      ],
      buttonText: 'Current Plan',
      buttonVariant: 'secondary',
      current: user.subscriptionStatus === 'free'
    },
    {
      name: 'Premium',
      price: '$7/month',
      description: 'Unlimited creativity for serious writers',
      features: [
        'Unlimited generations',
        'All story features',
        'Advanced tone control',
        'Plot expansion tools',
        'Character deep-dives',
        'Priority support',
        'Export in multiple formats'
      ],
      buttonText: user.subscriptionStatus === 'premium' ? 'Current Plan' : 'Upgrade Now',
      buttonVariant: user.subscriptionStatus === 'premium' ? 'secondary' : 'primary',
      current: user.subscriptionStatus === 'premium',
      popular: true,
      action: () => handlePurchase('premium')
    }
  ];

  const creditPackages = [
    { amount: 1, price: '$0.50', description: 'Single use' },
    { amount: 5, price: '$2.00', description: 'Small pack', savings: '20%' },
    { amount: 10, price: '$3.50', description: 'Popular choice', savings: '30%' },
    { amount: 25, price: '$7.50', description: 'Best value', savings: '40%' }
  ];

  if (isPreview) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-warm-600 max-w-2xl mx-auto">
            Start free and upgrade when you're ready for unlimited creativity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={feature.name}
              className={`card p-8 relative ${feature.popular ? 'ring-2 ring-primary' : ''}`}
            >
              {feature.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Crown className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-text mb-2">{feature.name}</h3>
                <div className="text-3xl font-bold text-primary mb-2">{feature.price}</div>
                <p className="text-warm-600">{feature.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {feature.features.map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-text">{item}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full ${feature.buttonVariant === 'primary' ? 'btn-primary' : 'btn-secondary'}`}
                disabled={feature.current}
              >
                {feature.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
          Features & Pricing
        </h1>
        <p className="text-lg text-warm-600 max-w-2xl mx-auto">
          Choose the plan that fits your creative needs
        </p>
      </div>

      {/* Current Status */}
      <div className="card p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-text mb-2">Your Account</h2>
            <div className="space-y-1 text-sm text-warm-600">
              <p>Plan: <span className="font-medium text-text">{user.subscriptionStatus === 'premium' ? 'Premium' : 'Free'}</span></p>
              <p>Credits: <span className="font-medium text-text">{user.credits}</span></p>
              {user.subscriptionStatus === 'free' && (
                <p>
                  Daily generations: <span className="font-medium text-text">
                    {user.dailyGenerations}/{user.maxDailyGenerations}
                  </span>
                </p>
              )}
            </div>
          </div>
          <div className="mt-4 sm:mt-0">
            <ConnectButton />
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {features.map((feature, index) => (
          <div 
            key={feature.name}
            className={`card p-8 relative ${feature.popular ? 'ring-2 ring-primary' : ''}`}
          >
            {feature.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Crown className="w-4 h-4" />
                  <span>Most Popular</span>
                </div>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-text mb-2">{feature.name}</h3>
              <div className="text-3xl font-bold text-primary mb-2">{feature.price}</div>
              <p className="text-warm-600">{feature.description}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {feature.features.map((item, idx) => (
                <li key={idx} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-text">{item}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={feature.action}
              disabled={feature.current || loading === 'premium'}
              className={`w-full ${feature.buttonVariant === 'primary' ? 'btn-primary' : 'btn-secondary'} ${
                loading === 'premium' ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {loading === 'premium' ? 'Processing...' : feature.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* Credit Packages */}
      <div className="card p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text mb-4">
            <Zap className="w-6 h-6 inline-block mr-2 text-accent" />
            Or Buy Credits
          </h2>
          <p className="text-warm-600">
            Perfect for occasional use of premium features
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {creditPackages.map((pkg, index) => (
            <div key={index} className="border border-warm-200 rounded-lg p-6 text-center relative">
              {pkg.savings && (
                <div className="absolute -top-2 -right-2 bg-accent text-white text-xs px-2 py-1 rounded-full">
                  Save {pkg.savings}
                </div>
              )}
              
              <div className="text-2xl font-bold text-text mb-2">{pkg.amount} Credits</div>
              <div className="text-xl font-semibold text-primary mb-2">{pkg.price}</div>
              <p className="text-sm text-warm-600 mb-4">{pkg.description}</p>
              
              <button
                onClick={() => handlePurchase('credits', pkg.amount)}
                disabled={loading === 'credits'}
                className={`w-full btn-secondary ${
                  loading === 'credits' ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {loading === 'credits' ? 'Processing...' : 'Purchase'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center text-sm text-warm-600">
          <p>Credits can be used for premium features like Plot Expansion and Narrative Snippets</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureSelector;