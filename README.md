# Pear Media AI Prototype

A web application that integrates multiple APIs for text enhancement and image generation workflows.

## Features

### Text Workflow
- Input a simple text prompt
- Enhance the prompt using NLP (OpenAI GPT-4o-mini)
- Approve the enhanced prompt
- Generate an image using DALL-E 3

### Image Workflow
- Upload an image
- Analyze the image using Gemini Vision
- Generate variations based on the analysis

## Tech Stack

- **Frontend:** React.js
- **Styling:** Tailwind CSS
- **APIs:**
  - OpenAI (GPT-4o-mini, DALL-E 3)
  - Google Gemini 1.5 Flash

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/pearmedia-ai-prototype.git
   cd pearmedia-ai-prototype
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your API keys:
   ```
   REACT_APP_OPENAI_API_KEY=your_openai_api_key
   REACT_APP_GEMINI_API_KEY=your_gemini_api_key
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Setup

1. **OpenAI:**
   - Sign up at [OpenAI](https://platform.openai.com/)
   - Create an API key
   - Ensure you have credits for GPT-4o-mini and DALL-E 3

2. **Google Gemini:**
   - Sign up at [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create an API key

## Project Structure

```
src/
├── components/
│   ├── Navbar.js
│   ├── WorkflowText.js
│   ├── WorkflowImage.js
│   └── ImageCard.js
├── utils/
│   └── apiHelpers.js
├── App.js
├── App.css
└── index.js
```

## Deployment

The app is deployed on Vercel. To deploy your own version:

1. Push the code to GitHub
2. Connect your GitHub repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Usage

1. **Text Workflow:**
   - Enter a text prompt
   - Click "Enhance Prompt"
   - Review and edit the enhanced prompt
   - Click "Approve & Generate Image"
   - View the generated image

2. **Image Workflow:**
   - Upload an image
   - Click "Analyze Image"
   - Review the analysis
   - Click "Generate Variations"
   - View the generated variations

## Screenshots

(Add screenshots here)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is for educational purposes.