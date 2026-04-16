import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import WorkflowText from './components/WorkflowText';
import WorkflowImage from './components/WorkflowImage';

function App() {
  const [activeTab, setActiveTab] = useState('text');
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex space-x-4 mb-4">
            <button
              onClick={() => setActiveTab('text')}
              className={`px-6 py-2 rounded-lg font-medium ${
                activeTab === 'text'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              Creative Studio (Text)
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`px-6 py-2 rounded-lg font-medium ${
                activeTab === 'image'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              Style Lab (Image)
            </button>
          </div>
        </div>

        {isLoading && (
          <div className="mb-4 p-4 bg-blue-100 border border-blue-300 rounded-lg">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-2"></div>
              Processing...
            </div>
          </div>
        )}

        {activeTab === 'text' && <WorkflowText setIsLoading={setIsLoading} />}
        {activeTab === 'image' && <WorkflowImage setIsLoading={setIsLoading} />}
      </div>
    </div>
  );
}

export default App;