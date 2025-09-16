import React, { useState } from 'react';
import { User, Settings, Download, Trash2, Edit } from 'lucide-react';
import { useUser } from '../context/UserContext';

const UserProfile = () => {
  const { user, logout } = useUser();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for saved stories
  const [savedStories] = useState([
    {
      id: 1,
      title: 'The Mysterious Forest',
      type: 'Character-Driven',
      tone: 'Mysterious',
      createdAt: '2024-01-15',
      preview: 'Elena stepped into the ancient forest, her heart pounding with anticipation...'
    },
    {
      id: 2,
      title: 'Space Adventure',
      type: 'Plot Expansion',
      tone: 'Adventurous',
      createdAt: '2024-01-14',
      preview: 'Captain Rodriguez gazed at the unknown planet through the viewport...'
    }
  ]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: User },
    { id: 'stories', name: 'My Stories', icon: Edit },
    { id: 'settings', name: 'Settings', icon: Settings }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Account Info */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text mb-4">Account Information</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-warm-600">Email:</span>
            <span className="font-medium text-text">{user.email || 'Not set'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-warm-600">Plan:</span>
            <span className="font-medium text-text">
              {user.subscriptionStatus === 'premium' ? 'Premium' : 'Free'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-warm-600">Credits:</span>
            <span className="font-medium text-text">{user.credits}</span>
          </div>
          {user.subscriptionStatus === 'free' && (
            <div className="flex justify-between">
              <span className="text-warm-600">Daily Generations:</span>
              <span className="font-medium text-text">
                {user.dailyGenerations}/{user.maxDailyGenerations}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Usage Stats */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text mb-4">Usage Statistics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">24</div>
            <div className="text-sm text-warm-600">Stories Generated</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">8</div>
            <div className="text-sm text-warm-600">Characters Created</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">12</div>
            <div className="text-sm text-warm-600">Plot Expansions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">5</div>
            <div className="text-sm text-warm-600">Saved Stories</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStories = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-text">My Stories</h2>
        <button className="btn-secondary">
          <Download className="w-4 h-4 mr-2" />
          Export All
        </button>
      </div>

      {savedStories.length === 0 ? (
        <div className="card p-8 text-center">
          <div className="bg-warm-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Edit className="w-8 h-8 text-warm-600" />
          </div>
          <h3 className="text-lg font-semibold text-text mb-2">No Stories Yet</h3>
          <p className="text-warm-600">Start generating stories to see them here!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {savedStories.map((story) => (
            <div key={story.id} className="card p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-text mb-1">{story.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-warm-600">
                    <span>{story.type}</span>
                    <span>•</span>
                    <span>{story.tone}</span>
                    <span>•</span>
                    <span>{story.createdAt}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-warm-600 hover:bg-warm-100 rounded-lg">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-text leading-relaxed">{story.preview}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      {/* Profile Settings */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text mb-4">Profile Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={user.email || ''}
              className="input-field"
              placeholder="Enter your email"
            />
          </div>
          <button className="btn-primary">
            Update Profile
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text mb-4">Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text">Email Notifications</div>
              <div className="text-sm text-warm-600">Receive updates about new features</div>
            </div>
            <input type="checkbox" className="w-4 h-4" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text">Auto-save Stories</div>
              <div className="text-sm text-warm-600">Automatically save generated stories</div>
            </div>
            <input type="checkbox" className="w-4 h-4" defaultChecked />
          </div>
        </div>
      </div>

      {/* Account Actions */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text mb-4">Account Actions</h2>
        <div className="space-y-3">
          <button className="w-full btn-secondary text-red-600 border-red-200 hover:bg-red-50">
            Export All Data
          </button>
          <button 
            onClick={logout}
            className="w-full btn-secondary text-red-600 border-red-200 hover:bg-red-50"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
          My Profile
        </h1>
        <p className="text-lg text-warm-600">
          Manage your account and view your creative journey
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text hover:bg-warm-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'stories' && renderStories()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;