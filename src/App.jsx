import React, { useState } from "react";
import EnhancedThreeScene from "./components/EnhancedThreeScene";
import EnhancedChatWindow from "./components/EnhancedChatWindow";
import geminiClient from "./utils/GeminiClient";
import { motion } from "framer-motion";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle sending messages to Gemini API
  const handleSendMessage = async (message) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await geminiClient.sendMessage(message);
      return response;
    } catch (err) {
      console.error("Error in handleSendMessage:", err);
      setError(err.message);
      return `Error: ${err.message}`;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Enhanced 3D Background */}
      <EnhancedThreeScene />

      {/* Chat Interface */}
      <EnhancedChatWindow
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />

      {/* Enhanced Error notification with animations */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="fixed top-4 right-4 max-w-md p-4 bg-red-500/20 backdrop-blur-md border border-red-500/50 rounded-lg shadow-[0_0_30px_rgba(239,68,68,0.3)] animate-slide-up z-50"
        >
          <div className="flex items-start space-x-3">
            <motion.svg
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: 3 }}
              className="w-6 h-6 text-red-400 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </motion.svg>
            <div className="flex-1">
              <h3 className="text-red-300 font-semibold">Error</h3>
              <p className="text-red-200 text-sm mt-1">{error}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setError(null)}
              className="text-red-300 hover:text-red-100 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Animated Floating UI elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="fixed top-8 left-8 w-20 h-20 bg-neon-blue/10 rounded-full blur-2xl pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="fixed bottom-8 right-8 w-32 h-32 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="fixed top-1/2 right-12 w-16 h-16 bg-neon-pink/10 rounded-full blur-xl pointer-events-none"
      />
    </div>
  );
}

export default App;
