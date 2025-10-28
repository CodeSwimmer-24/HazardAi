# AI Hazard Detection System

## ChatGPT API Integration Setup

This app now includes AI-powered hazard detection using ChatGPT's vision capabilities. Follow these steps to set up the API integration:

### 1. Get OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Create a new API key
4. Copy the API key (it starts with `sk-`)

### 2. Configure API Key

**Option A: Environment Variable (Recommended)**

1. Create a `.env` file in your project root
2. Add: `EXPO_PUBLIC_OPENAI_API_KEY=your-actual-api-key-here`
3. Replace `your-actual-api-key-here` with your actual API key
4. Add `.env` to your `.gitignore` file

**Option B: Direct Configuration**

1. Open `config/api.ts`
2. Replace `'your-openai-api-key-here'` with your actual API key

### 3. API Usage

The app will automatically:

- Convert uploaded images to base64 format
- Send them to ChatGPT with a detailed hazard detection prompt
- Parse the AI response and display structured results
- Fall back to mock data if the API fails

### 4. Features

- **Real-time AI Analysis**: Upload any image for instant hazard detection
- **Comprehensive Detection**: Identifies various hazard types (electrical, fire, slip, PPE violations, etc.)
- **Risk Assessment**: Provides risk levels (Low/Medium/High/Critical)
- **Severity Classification**: Uses industry-standard severity levels
- **Actionable Recommendations**: Suggests specific corrective actions
- **Department Assignment**: Identifies responsible departments
- **Error Handling**: Graceful fallback with user-friendly error messages

### 5. API Costs

- Uses GPT-4 Vision Preview model
- Costs approximately $0.01-0.02 per image analysis
- Monitor usage in your OpenAI dashboard

### 6. Troubleshooting

**Common Issues:**

- **401 Error**: Invalid API key - check your configuration
- **429 Error**: Rate limit exceeded - wait and try again
- **Network Error**: Check internet connection
- **Analysis Fails**: App falls back to mock data automatically

**Debug Mode:**

- Check console logs for detailed error information
- Raw AI responses are stored in `rawResponse` field for debugging

### 7. Security Notes

- Never commit API keys to version control
- Use environment variables for production
- Monitor API usage regularly
- Consider implementing rate limiting for production use

## Usage

1. Open the Upload tab
2. Take a photo or select from gallery
3. Tap "Analyze with AI"
4. View comprehensive hazard analysis results
5. Save the hazard to your list

The AI will analyze the image and provide detailed information about any detected hazards, including risk levels, severity, recommendations, and responsible departments.
