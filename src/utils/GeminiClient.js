import axios from "axios";

// Configuration
const USE_BACKEND_PROXY = import.meta.env.VITE_USE_BACKEND_PROXY === "true";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3001";
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

/**
 * GeminiClient - Handles all interactions with the Gemini API
 */
class GeminiClient {
  constructor() {
    this.conversationHistory = [];
    this.maxHistoryLength = 10; // Keep last 10 exchanges for context
  }

  /**
   * Send a message to Gemini API and get response
   * @param {string} message - User's message
   * @returns {Promise<string>} - AI response
   */
  async sendMessage(message) {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: "user",
        parts: [{ text: message }],
      });

      // Trim history if too long
      if (this.conversationHistory.length > this.maxHistoryLength * 2) {
        this.conversationHistory = this.conversationHistory.slice(
          -this.maxHistoryLength * 2
        );
      }

      let response;

      if (USE_BACKEND_PROXY) {
        // Use backend proxy
        response = await this.sendViaBackend(message);
      } else {
        // Direct API call
        response = await this.sendDirectly(message);
      }

      // Add AI response to history
      this.conversationHistory.push({
        role: "model",
        parts: [{ text: response }],
      });

      return response;
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      throw new Error(this.getErrorMessage(error));
    }
  }

  /**
   * Send message directly to Gemini API
   * @param {string} message - User's message
   * @returns {Promise<string>} - AI response
   */
  async sendDirectly(message) {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
      throw new Error(
        "Gemini API key is not configured. Please set VITE_GEMINI_API_KEY in your .env file."
      );
    }

    const requestBody = {
      contents: [
        {
          parts: [{ text: message }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
      safetySettings: [
        {
          category: "HARM_CATEGORY_HARASSMENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
          category: "HARM_CATEGORY_HATE_SPEECH",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
          category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
          category: "HARM_CATEGORY_DANGEROUS_CONTENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
      ],
    };

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      requestBody,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return this.extractTextFromResponse(response.data);
  }

  /**
   * Send message via backend proxy
   * @param {string} message - User's message
   * @returns {Promise<string>} - AI response
   */
  async sendViaBackend(message) {
    const response = await axios.post(
      `${BACKEND_URL}/api/chat`,
      {
        message,
        history: this.conversationHistory,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000, // 30 second timeout
      }
    );

    return response.data.response;
  }

  /**
   * Extract text from Gemini API response
   * @param {Object} data - API response data
   * @returns {string} - Extracted text
   */
  extractTextFromResponse(data) {
    try {
      if (data.candidates && data.candidates.length > 0) {
        const candidate = data.candidates[0];
        if (
          candidate.content &&
          candidate.content.parts &&
          candidate.content.parts.length > 0
        ) {
          return candidate.content.parts[0].text;
        }
      }
      throw new Error("Invalid response format from Gemini API");
    } catch (error) {
      console.error("Error extracting text from response:", error);
      throw new Error("Failed to parse AI response");
    }
  }

  /**
   * Get user-friendly error message
   * @param {Error} error - Error object
   * @returns {string} - User-friendly error message
   */
  getErrorMessage(error) {
    if (error.response) {
      // API returned an error
      const status = error.response.status;
      switch (status) {
        case 400:
          return "Invalid request. Please try again with a different message.";
        case 401:
          return "API key is invalid. Please check your configuration.";
        case 403:
          return "Access forbidden. Please verify your API key permissions.";
        case 429:
          return "Too many requests. Please wait a moment and try again.";
        case 500:
          return "Gemini service error. Please try again later.";
        default:
          return `API error (${status}). Please try again.`;
      }
    } else if (error.request) {
      // Request was made but no response received
      return "Network error. Please check your internet connection.";
    } else {
      // Something else happened
      return error.message || "An unexpected error occurred. Please try again.";
    }
  }

  /**
   * Clear conversation history
   */
  clearHistory() {
    this.conversationHistory = [];
  }

  /**
   * Get current conversation history
   * @returns {Array} - Conversation history
   */
  getHistory() {
    return this.conversationHistory;
  }

  /**
   * Stream response from Gemini API (for future implementation)
   * @param {string} message - User's message
   * @param {Function} onChunk - Callback for each chunk
   */
  async streamMessage(message, onChunk) {
    // TODO: Implement streaming for real-time responses
    // This would use Server-Sent Events or WebSockets
    throw new Error("Streaming not yet implemented");
  }
}

// Export singleton instance
const geminiClient = new GeminiClient();
export default geminiClient;
