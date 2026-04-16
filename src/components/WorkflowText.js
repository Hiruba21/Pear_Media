import React, { useState } from 'react';
import { getEnhancedPrompt, generateImage } from '../utils/apiHelpers';
import ImageCard from './ImageCard';

const WorkflowText = ({ setIsLoading }) => {
  const [userPrompt, setUserPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [approvedPrompt, setApprovedPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [step, setStep] = useState(1); // 1: input, 2: enhance, 3: approve, 4: generate

  const handleEnhance = async () => {
    if (!userPrompt.trim()) return;
    setIsLoading(true);
    try {
      const enhanced = await getEnhancedPrompt(userPrompt);
      setEnhancedPrompt(enhanced);
      setStep(2);
    } catch (error) {
      alert('Error enhancing prompt: ' + error.message);
    }
    setIsLoading(false);
  };

  const handleApprove = () => {
    setApprovedPrompt(enhancedPrompt);
    setStep(3);
  };

  const handleGenerateImage = async () => {
    setIsLoading(true);
    try {
      const imageUrl = await generateImage(approvedPrompt);
      setGeneratedImage(imageUrl);
      setStep(4);
    } catch (error) {
      alert('Error generating image: ' + error.message);
    }
    setIsLoading(false);
  };

  const reset = () => {
    setUserPrompt('');
    setEnhancedPrompt('');
    setApprovedPrompt('');
    setGeneratedImage('');
    setStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Creative Studio - Text to Image</h2>

      {step === 1 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <label className="block text-sm font-medium mb-2">Enter your text prompt:</label>
          <textarea
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            rows="4"
            placeholder="Describe what you want to generate..."
          />
          <button
            onClick={handleEnhance}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            Enhance Prompt
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Enhanced Prompt</h3>
          <textarea
            value={enhancedPrompt}
            onChange={(e) => setEnhancedPrompt(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            rows="6"
          />
          <div className="flex space-x-4">
            <button
              onClick={handleApprove}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >
              Approve & Generate Image
            </button>
            <button
              onClick={() => setStep(1)}
              className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
            >
              Edit Original
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Generating Image...</h3>
          <p>Approved prompt: {approvedPrompt}</p>
          <button
            onClick={handleGenerateImage}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 mt-4"
          >
            Generate Image
          </button>
        </div>
      )}

      {step === 4 && generatedImage && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Generated Image</h3>
          <ImageCard imageUrl={generatedImage} />
          <button
            onClick={reset}
            className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 mt-4"
          >
            Start New
          </button>
        </div>
      )}
    </div>
  );
};

export default WorkflowText;