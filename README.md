# Futuristic AI Chatbot with 3D Effects 🚀

A stunning React-based chatbot UI with 3D animated backgrounds powered by Three.js and integrated with Google's Gemini AI API. Features a futuristic design with neon colors, glassmorphism effects, and smooth animations.

![Chatbot Demo](demo-preview.png)

## ✨ Features

- **3D Animated Background**: Floating geometric shapes and particle wave system using Three.js
- **Glassmorphism Design**: Modern translucent UI with blur effects and neon accents
- **Gemini AI Integration**: Powered by Google's Gemini Pro API for intelligent conversations
- **Real-time Chat**: Interactive chat interface with typing indicators
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Smooth Animations**: Custom Tailwind animations for a premium user experience
- **Conversation History**: Maintains context across multiple messages
- **Error Handling**: Graceful error messages and network issue handling
- **Backend Option**: Optional Node.js proxy server for API key security

## 🎨 Design Highlights

- Neon color palette (blue, purple, cyan, pink)
- Floating chat bubbles with glow effects
- 3D particle waves and rotating geometric shapes
- Glassmorphism chat window with backdrop blur
- Custom scrollbar styling
- Animated typing indicators
- Smooth hover and focus transitions

## 📁 Project Structure

```
Chatbot/
├── src/
│   ├── components/
│   │   ├── ThreeScene.jsx       # 3D background with Three.js
│   │   └── ChatWindow.jsx       # Main chat interface
│   ├── utils/
│   │   └── GeminiClient.js      # API client for Gemini
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── server/
│   └── index.js                 # Optional backend proxy server
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   cd "c:\Users\vishw\OneDrive\Desktop\Chatbot"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Add your Gemini API key to `.env`**
   ```env
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   VITE_USE_BACKEND_PROXY=false
   ```

### Running the Application

#### Option 1: Direct API Calls (Recommended for Development)

```bash
npm run dev
```

The app will open at `http://localhost:3000`

#### Option 2: With Backend Proxy (Recommended for Production)

1. **Update `.env`**
   ```env
   VITE_USE_BACKEND_PROXY=true
   VITE_BACKEND_URL=http://localhost:3001
   GEMINI_API_KEY=your_actual_api_key_here
   ```

2. **Start the backend server**
   ```bash
   npm run server
   ```

3. **In a new terminal, start the frontend**
   ```bash
   npm run dev
   ```

### Building for Production

```bash
npm run build
npm run preview
```

## 🎮 Usage

1. Open the application in your browser
2. Type your message in the input field at the bottom
3. Press Enter or click the Send button
4. Watch the AI respond with intelligent answers
5. The 3D background will animate smoothly while you chat

### Keyboard Shortcuts

- `Enter` - Send message
- `Shift + Enter` - New line in message

## 🛠️ Configuration

### Tailwind Configuration

Custom animations and colors are defined in `tailwind.config.js`:

- **Colors**: `neon-blue`, `neon-purple`, `neon-pink`, `neon-cyan`
- **Animations**: `float`, `pulse-slow`, `glow`, `slide-up`, `fade-in`

### Gemini API Settings

Modify API parameters in `src/utils/GeminiClient.js`:

```javascript
generationConfig: {
  temperature: 0.7,      // Creativity (0-1)
  topK: 40,             // Token sampling
  topP: 0.95,           // Nucleus sampling
  maxOutputTokens: 1024 // Response length
}
```

### Three.js Scene

Customize the 3D background in `src/components/ThreeScene.jsx`:

- Particle count: `particleCount = 3000`
- Shape count: Loop from `0 to 15`
- Animation speeds and colors

## 📦 Dependencies

### Core
- **React 18.2** - UI framework
- **Three.js 0.160** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful Three.js helpers

### Styling
- **TailwindCSS 3.4** - Utility-first CSS
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

### API & Backend
- **Axios** - HTTP client
- **Express** - Backend server
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Build Tools
- **Vite 5.0** - Fast build tool
- **@vitejs/plugin-react** - React plugin for Vite

## 🔧 Troubleshooting

### API Key Issues
- Ensure your Gemini API key is valid
- Check that `.env` file is in the root directory
- Restart the dev server after changing `.env`

### 3D Performance
- Reduce particle count in `ThreeScene.jsx` if needed
- Disable some geometric shapes for better performance
- Check GPU acceleration in browser settings

### Network Errors
- Check internet connection
- Verify CORS settings if using backend proxy
- Ensure backend server is running on correct port

## 🎨 Customization Ideas

1. **Change color scheme**: Modify neon colors in `tailwind.config.js`
2. **Add more shapes**: Increase loop count in `FloatingShapes` component
3. **Custom animations**: Add keyframes in Tailwind config
4. **Different AI model**: Change model in `GeminiClient.js`
5. **Voice input**: Add Web Speech API integration
6. **Dark/Light mode**: Implement theme toggle
7. **Message history**: Add local storage persistence
8. **File uploads**: Extend Gemini API calls for vision models

## 📝 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `VITE_GEMINI_API_KEY` | Your Gemini API key | Yes | - |
| `VITE_USE_BACKEND_PROXY` | Use backend server | No | `false` |
| `VITE_BACKEND_URL` | Backend server URL | No | `http://localhost:3001` |
| `GEMINI_API_KEY` | Backend API key | If using proxy | - |

## 🔒 Security Notes

- Never commit `.env` file to version control
- Use backend proxy for production to hide API keys
- Implement rate limiting for production deployments
- Add authentication if needed for multi-user systems
- Enable HTTPS in production

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 🙏 Acknowledgments

- Google Gemini AI for the powerful language model
- Three.js community for amazing 3D graphics
- React Three Fiber for seamless React integration
- TailwindCSS for excellent utility classes

## 📧 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the Gemini API documentation
3. Open an issue on GitHub

---

Built with ❤️ using React, Three.js, and Gemini AI

Enjoy your futuristic chatbot experience! 🚀✨
