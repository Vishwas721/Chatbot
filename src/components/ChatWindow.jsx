import React, { useState, useRef, useEffect } from 'react';

// Typing indicator component
function TypingIndicator() {
  return (
    <div className="flex items-center space-x-2 p-4">
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-neon-cyan rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
      <span className="text-neon-cyan text-sm">AI is thinking...</span>
    </div>
  );
}

// Chat bubble component
function ChatBubble({ message, isUser, timestamp }) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-slide-up`}>
      <div
        className={`max-w-[70%] md:max-w-[60%] rounded-2xl px-5 py-3 backdrop-blur-md ${
          isUser
            ? 'bg-gradient-to-br from-neon-blue/30 to-neon-purple/30 border border-neon-blue/50 shadow-[0_0_20px_rgba(0,212,255,0.3)]'
            : 'bg-gradient-to-br from-gray-800/40 to-gray-900/40 border border-gray-700/50 shadow-[0_0_20px_rgba(179,0,255,0.2)]'
        } transition-all duration-300 hover:scale-[1.02]`}
      >
        <p className="text-white text-sm md:text-base leading-relaxed break-words">{message}</p>
        <span className="text-xs text-gray-400 mt-2 block">{timestamp}</span>
      </div>
    </div>
  );
}

// Main ChatWindow component
export default function ChatWindow({ onSendMessage, isLoading }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant powered by Gemini. How can I help you today?",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    {
      id: 2,
      text: "Hi! Can you tell me about quantum computing?",
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    {
      id: 3,
      text: "Quantum computing is a revolutionary computing paradigm that leverages quantum mechanical phenomena like superposition and entanglement. Unlike classical computers that use bits (0 or 1), quantum computers use quantum bits or 'qubits' that can exist in multiple states simultaneously.",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Add new message from parent
  useEffect(() => {
    if (window.addMessageToChat) {
      window.addMessageToChat = (text, isUser) => {
        const newMessage = {
          id: Date.now(),
          text,
          isUser,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, newMessage]);
      };
    }
  }, []);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Call parent's send message handler
    if (onSendMessage) {
      const response = await onSendMessage(inputValue);
      if (response) {
        const aiMessage = {
          id: Date.now() + 1,
          text: response,
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMessage]);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 md:p-8">
      {/* Main chat container with glassmorphism */}
      <div className="w-full max-w-4xl h-[85vh] md:h-[80vh] flex flex-col backdrop-blur-xl bg-gradient-to-br from-gray-900/30 to-gray-800/20 border border-gray-700/50 rounded-3xl shadow-[0_8px_32px_0_rgba(0,212,255,0.2)] overflow-hidden animate-fade-in">
        
        {/* Header */}
        <div className="px-6 py-4 backdrop-blur-md bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse-slow shadow-[0_0_10px_rgba(0,255,247,0.8)]"></div>
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-cyan bg-clip-text text-transparent">
                Gemini AI Chat
              </h1>
            </div>
            <div className="text-xs md:text-sm text-gray-400">
              {messages.length} messages
            </div>
          </div>
        </div>

        {/* Messages area */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-4 md:px-6 py-4 space-y-4 scrollbar-thin scrollbar-thumb-neon-blue/50 scrollbar-track-transparent"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(0, 212, 255, 0.5) transparent',
          }}
        >
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message.text}
              isUser={message.isUser}
              timestamp={message.timestamp}
            />
          ))}
          
          {isLoading && <TypingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-4 md:p-6 backdrop-blur-md bg-gradient-to-r from-gray-900/40 to-gray-800/40 border-t border-gray-700/50">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                disabled={isLoading}
                className="w-full px-5 py-3 md:py-4 bg-gray-800/50 border border-gray-700/70 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/50 transition-all duration-300 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                {inputValue.length > 0 && `${inputValue.length} chars`}
              </div>
            </div>
            
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              className="px-6 py-3 md:py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-2xl text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center space-x-2 text-sm md:text-base"
            >
              <span>Send</span>
              <svg
                className="w-4 h-4 md:w-5 md:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
          
          {/* Character counter and hint */}
          <div className="mt-2 text-xs text-gray-500 flex justify-between items-center">
            <span>Press Enter to send, Shift+Enter for new line</span>
            <span className="text-neon-cyan">Powered by Gemini</span>
          </div>
        </div>
      </div>
    </div>
  );
}
