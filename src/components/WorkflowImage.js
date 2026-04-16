import React, { useState } from 'react';
import { analyzeImage, generateImageVariation } from '../utils/apiHelpers';
import ImageCard from './ImageCard';

const WorkflowImage = ({ setIsLoading }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [generatedVariations, setGeneratedVariations] = useState([]);
  const [step, setStep] = useState(1); // 1: upload, 2: analyze, 3: generate

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setStep(2);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    try {
      const analysisResult = await analyzeImage(imagePreview);
      setAnalysis(analysisResult);
      setStep(3);
    } catch (error) {
      alert('Error analyzing image: ' + error.message);
    }
    setIsLoading(false);
  };

  const handleGenerateVariations = async () => {
    setIsLoading(true);
    try {
      const variations = await generateImageVariation(analysis);
      setGeneratedVariations(variations);
      setStep(4);
    } catch (error) {
      alert('Error generating variations: ' + error.message);
    }
    setIsLoading(false);
  };

  const reset = () => {
    setSelectedFile(null);
    setImagePreview('');
    setAnalysis('');
    setGeneratedVariations([]);
    setStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Style Lab - Image Analysis & Variations</h2>

      {step === 1 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <label className="block text-sm font-medium mb-2">Upload an image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="w-full p-3 border border-gray-300 rounded-lg"
          />
        </div>
      )}

      {step === 2 && imagePreview && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Uploaded Image</h3>
          <img src={imagePreview} alt="Uploaded" className="max-w-full h-auto mb-4" />
          <button
            onClick={handleAnalyze}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            Analyze Image
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Image Analysis</h3>
          <p className="mb-4">{analysis}</p>
          <button
            onClick={handleGenerateVariations}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Generate Variations
          </button>
        </div>
      )}

      {step === 4 && generatedVariations.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Generated Variations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedVariations.map((variation, index) => (
              <ImageCard key={index} imageUrl={variation} />
            ))}
          </div>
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

export default WorkflowImage;