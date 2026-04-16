// apiHelpers.js

// OpenAI API for text enhancement
export const getEnhancedPrompt = async (input) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert prompt engineer. Transform the following simple request into a detailed, descriptive prompt for image generation, including lighting, camera angle, artistic style, and vivid details. Keep it under 100 words.'
        },
        {
          role: 'user',
          content: input
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error('Failed to enhance prompt');
  }

  const data = await response.json();
  return data.choices[0].message.content;
};

// OpenAI DALL-E for image generation
export const generateImage = async (prompt) => {
  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: '1024x1024'
    })
  });

  if (!response.ok) {
    throw new Error('Failed to generate image');
  }

  const data = await response.json();
  return data.data[0].url;
};

// Gemini for image analysis
export const analyzeImage = async (base64Image) => {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.REACT_APP_GEMINI_API_KEY}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: 'Analyze this image and describe: main objects, theme, style, color palette, and mood. Provide a structured summary.' },
          {
            inline_data: {
              mime_type: 'image/jpeg',
              data: base64Image.split(',')[1] // Remove data:image/jpeg;base64,
            }
          }
        ]
      }]
    })
  });

  if (!response.ok) {
    throw new Error('Failed to analyze image');
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
};

// Generate image variations based on analysis
export const generateImageVariation = async (analysis) => {
  const variationPrompt = `Create a variation of an image with this description: ${analysis}. Make it different but similar in style.`;

  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'dall-e-3',
      prompt: variationPrompt,
      n: 2, // Generate 2 variations
      size: '1024x1024'
    })
  });

  if (!response.ok) {
    throw new Error('Failed to generate variations');
  }

  const data = await response.json();
  return data.data.map(img => img.url);
};