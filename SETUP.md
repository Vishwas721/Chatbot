# Quick Setup Guide 🚀

Follow these steps to get your futuristic chatbot up and running in minutes!

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including React, Three.js, TailwindCSS, and more.

## Step 2: Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

## Step 3: Configure Environment Variables

Open the `.env` file in the project root and replace `your_gemini_api_key_here` with your actual API key:

```env
VITE_GEMINI_API_KEY=AIzaSyAbc123YourActualKeyHere
GEMINI_API_KEY=AIzaSyAbc123YourActualKeyHere
VITE_USE_BACKEND_PROXY=false
VITE_BACKEND_URL=http://localhost:3001
```

**Important:** Keep your API key secret! Never commit the `.env` file to version control.

## Step 4: Start the Development Server

Run the following command:

```bash
npm run dev
```

The application will automatically open in your default browser at `http://localhost:3000`

## Step 5: Start Chatting! 💬

You should now see:
- A beautiful 3D animated background with floating shapes
- A glassmorphic chat window in the center
- Sample messages to demonstrate the UI
- An input field at the bottom to type your messages

Try asking the AI questions like:
- "What is artificial intelligence?"
- "Explain quantum computing"
- "Write a short poem about space"
- "How does machine learning work?"

## Optional: Using Backend Proxy (Recommended for Production)

If you want to hide your API key from the frontend:

1. Update `.env`:
   ```env
   VITE_USE_BACKEND_PROXY=true
   ```

2. Start the backend server in a new terminal:
   ```bash
   npm run server
   ```

3. Start the frontend in another terminal:
   ```bash
   npm run dev
   ```

## Troubleshooting

### "API key is not configured" error
- Check that you've replaced `your_gemini_api_key_here` with your actual key
- Ensure the `.env` file is in the project root directory
- Restart the dev server after changing `.env`

### 3D background not showing
- Check browser console for errors
- Ensure your browser supports WebGL
- Try updating your graphics drivers

### "Network error" message
- Verify your internet connection
- Check if the Gemini API is accessible from your region
- Try using the backend proxy option

### Port already in use
- Change the port in `vite.config.js` (default is 3000)
- Or kill the process using that port

## Next Steps

- Customize the colors in `tailwind.config.js`
- Modify the 3D scene in `src/components/ThreeScene.jsx`
- Adjust AI parameters in `src/utils/GeminiClient.js`
- Add new features like voice input or message history

## Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

Preview the production build locally:

```bash
npm run preview
```

---

**Need Help?** Check the main README.md for detailed documentation!

Enjoy your futuristic AI chatbot! 🎉✨
