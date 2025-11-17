import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Bot, User, Zap } from "lucide-react";
import gsap from "gsap";

// Enhanced Chat Bubble with Advanced Animations
const EnhancedChatBubble = ({ message, index }) => {
  const isBot = message.sender === "bot";
  const bubbleRef = useRef(null);

  useEffect(() => {
    if (bubbleRef.current) {
      gsap.from(bubbleRef.current, {
        scale: 0.8,
        opacity: 0,
        y: 30,
        duration: 0.5,
        ease: "back.out(1.7)",
        delay: index * 0.1,
      });
    }
  }, [index]);

  return (
    <motion.div
      ref={bubbleRef}
      initial={{ opacity: 0, x: isBot ? -50 : 50, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.05,
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: isBot
          ? "0 0 30px rgba(0, 212, 255, 0.5)"
          : "0 0 30px rgba(179, 0, 255, 0.5)",
        transition: { duration: 0.2 },
      }}
      className={`flex ${isBot ? "justify-start" : "justify-end"} mb-6 group`}
    >
      <div
        className={`flex items-start max-w-[75%] ${
          isBot ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {/* Avatar with Glow Effect */}
        <motion.div
          whileHover={{ scale: 1.2, rotate: 360 }}
          transition={{ duration: 0.5 }}
          className={`relative flex-shrink-0 ${isBot ? "mr-3" : "ml-3"}`}
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isBot
                ? "bg-gradient-to-br from-cyan-500 to-blue-600 shadow-[0_0_20px_rgba(0,212,255,0.6)]"
                : "bg-gradient-to-br from-purple-500 to-pink-600 shadow-[0_0_20px_rgba(179,0,255,0.6)]"
            }`}
          >
            {isBot ? (
              <Bot className="w-6 h-6 text-white" />
            ) : (
              <User className="w-6 h-6 text-white" />
            )}
          </div>

          {/* Animated Ring */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute inset-0 rounded-full ${
              isBot ? "bg-cyan-500" : "bg-purple-500"
            } opacity-30`}
          />
        </motion.div>

        {/* Message Bubble */}
        <motion.div
          whileHover={{ y: -2 }}
          className={`relative px-6 py-4 rounded-2xl backdrop-blur-xl ${
            isBot
              ? "bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30"
              : "bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/30"
          } shadow-lg`}
        >
          {/* Shine Effect */}
          <motion.div
            animate={{
              x: ["-100%", "200%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatDelay: 5,
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            style={{ clipPath: "inset(0 0 0 0 round 1rem)" }}
          />

          {/* Text Content */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-100 text-base leading-relaxed relative z-10"
          >
            {message.text}
          </motion.p>

          {/* Timestamp */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.4 }}
            className="text-xs text-gray-400 mt-2 block"
          >
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </motion.span>

          {/* Corner Accent */}
          <div
            className={`absolute ${
              isBot ? "-left-1" : "-right-1"
            } top-4 w-2 h-2 rounded-full ${
              isBot ? "bg-cyan-500" : "bg-purple-500"
            } shadow-[0_0_10px_currentColor]`}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

// Enhanced Typing Indicator
const EnhancedTypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex items-center space-x-3 mb-6"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(0,212,255,0.6)]"
      >
        <Bot className="w-5 h-5 text-white" />
      </motion.div>

      <div className="px-6 py-4 rounded-2xl backdrop-blur-xl bg-cyan-500/10 border border-cyan-500/30">
        <div className="flex space-x-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -10, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-2.5 h-2.5 rounded-full bg-cyan-400"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Main Enhanced Chat Window
export default function EnhancedChatWindow({ onSendMessage }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant powered by Gemini. How can I help you today?",
      sender: "bot",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      const scrollHeight = chatContainerRef.current.scrollHeight;
      gsap.to(chatContainerRef.current, {
        scrollTop: scrollHeight,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await onSendMessage(inputValue);

      setTimeout(() => {
        const botMessage = {
          id: Date.now() + 1,
          text: response,
          sender: "bot",
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setIsTyping(false);
      }, 1000);
    } catch (error) {
      console.error("Error sending message:", error);
      setIsTyping(false);

      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I encountered an error. Please try again.",
        sender: "bot",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full max-w-4xl mx-auto h-[85vh] flex flex-col"
    >
      {/* Header with Animated Background */}
      <motion.div
        className="relative backdrop-blur-2xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-cyan-500/30 rounded-t-3xl p-6 shadow-[0_0_50px_rgba(0,212,255,0.3)]"
        whileHover={{ boxShadow: "0 0 60px rgba(0,212,255,0.5)" }}
      >
        {/* Animated Particles Background */}
        <div className="absolute inset-0 overflow-hidden rounded-t-3xl">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              animate={{
                x: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
                y: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.8)]"
            >
              <Sparkles className="w-6 h-6 text-white" />
            </motion.div>

            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              >
                AI Assistant
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-sm text-gray-400"
              >
                Powered by Gemini 2.0
              </motion.p>
            </div>
          </div>

          {/* Status Indicator */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center space-x-2"
          >
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            <span className="text-sm text-gray-400">Online</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Chat Messages Area */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-6 backdrop-blur-2xl bg-black/20 border-x border-cyan-500/20 custom-scrollbar"
      >
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <EnhancedChatBubble
              key={message.id}
              message={message}
              index={index}
            />
          ))}
          {isTyping && <EnhancedTypingIndicator key="typing" />}
        </AnimatePresence>
      </div>

      {/* Input Area with Animations */}
      <motion.div
        className="relative backdrop-blur-2xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-cyan-500/30 rounded-b-3xl p-6 shadow-[0_0_50px_rgba(0,212,255,0.3)]"
        animate={{
          boxShadow: isFocused
            ? "0 0 60px rgba(0,212,255,0.5)"
            : "0 0 50px rgba(0,212,255,0.3)",
        }}
      >
        <div className="flex items-end space-x-4">
          {/* Input Field */}
          <motion.div className="flex-1 relative" whileTap={{ scale: 0.99 }}>
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Type your message... (Press Enter to send)"
              rows={1}
              className="w-full px-6 py-4 bg-gray-900/50 border border-cyan-500/30 rounded-2xl text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 resize-none transition-all duration-300"
              style={{ minHeight: "56px", maxHeight: "150px" }}
            />

            {/* Character Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: inputValue.length > 0 ? 1 : 0 }}
              className="absolute bottom-2 right-2 text-xs text-gray-500"
            >
              {inputValue.length}
            </motion.div>
          </motion.div>

          {/* Send Button */}
          <motion.button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative p-4 rounded-2xl transition-all duration-300 ${
              inputValue.trim()
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_30px_rgba(0,212,255,0.6)] cursor-pointer"
                : "bg-gray-700 cursor-not-allowed opacity-50"
            }`}
          >
            <Send className="w-6 h-6 text-white" />

            {inputValue.trim() && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-20 blur-xl"
              />
            )}
          </motion.button>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center space-x-2 mt-4"
        >
          <Zap className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-gray-500">
            Quick tip: Use Shift+Enter for new line
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
