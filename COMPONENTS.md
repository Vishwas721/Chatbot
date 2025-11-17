# Component Documentation 📚

Detailed documentation for each component in the futuristic chatbot application.

---

## 🎨 ThreeScene.jsx

**Location:** `src/components/ThreeScene.jsx`

**Purpose:** Renders the 3D animated background using Three.js and React Three Fiber.

### Sub-components

#### ParticleWave
Creates a system of 3000 animated particles that form a wave-like pattern.

**Features:**
- 3000 particles with random positions
- Individual color assignment (cyan/blue spectrum)
- Continuous rotation and wave motion
- Additive blending for glow effect

**Customization:**
```javascript
const particleCount = 3000; // Adjust particle density
```

#### FloatingShapes
Generates 15 random geometric shapes (boxes, spheres, tori) that float and rotate.

**Features:**
- 3 types of geometries: box, sphere, torus
- Random positions, rotations, and scales
- Wireframe rendering with emissive materials
- Independent rotation speeds

**Customization:**
```javascript
for (let i = 0; i < 15; i++) { // Change number of shapes
  // Shape configuration
}
```

### Lighting Setup
- **Ambient Light**: Base illumination (intensity: 0.3)
- **Point Lights**: Two colored lights (cyan and purple)
- **Spot Light**: Focused pink light from above

---

## 💬 ChatWindow.jsx

**Location:** `src/components/ChatWindow.jsx`

**Purpose:** Main chat interface with glassmorphism styling and message handling.

### Sub-components

#### TypingIndicator
Displays animated dots when AI is processing a response.

**Features:**
- Three bouncing dots with staggered animation delays
- Cyan neon color matching the theme
- "AI is thinking..." message

#### ChatBubble
Individual message component with styling based on sender.

**Props:**
- `message` (string): The message text
- `isUser` (boolean): Whether message is from user
- `timestamp` (string): Message timestamp

**Features:**
- Glassmorphic background with blur effect
- Different styling for user vs AI messages
- Hover scale animation
- Neon glow effects
- Responsive width (70% on desktop, adjusts on mobile)

### Main ChatWindow Props

- `onSendMessage` (function): Callback for sending messages
- `isLoading` (boolean): Shows typing indicator

### State Management

```javascript
const [messages, setMessages] = useState([...]); // Message history
const [inputValue, setInputValue] = useState(''); // Input field value
```

### Features

1. **Message Display**
   - Scrollable message area
   - Auto-scroll to latest message
   - Sample messages pre-loaded

2. **Input Area**
   - Floating glassmorphic input
   - Character counter
   - Keyboard shortcuts (Enter to send, Shift+Enter for new line)
   - Disabled state during loading

3. **Header**
   - Status indicator (animated pulse dot)
   - Message counter
   - Gradient title

4. **Animations**
   - Slide-up animation for new messages
   - Hover effects on bubbles
   - Smooth transitions

---

## 🤖 GeminiClient.js

**Location:** `src/utils/GeminiClient.js`

**Purpose:** Handles all communication with the Gemini API.

### Class: GeminiClient

Singleton class that manages API requests and conversation history.

### Methods

#### `sendMessage(message)`
Sends a message to Gemini and returns the response.

**Parameters:**
- `message` (string): User's message

**Returns:** 
- Promise<string>: AI response

**Features:**
- Maintains conversation history
- Automatic history trimming (keeps last 10 exchanges)
- Error handling with user-friendly messages
- Support for both direct API and backend proxy

#### `sendDirectly(message)`
Makes a direct call to Gemini API.

**Configuration:**
```javascript
generationConfig: {
  temperature: 0.7,      // Controls randomness (0-1)
  topK: 40,             // Limits token selection
  topP: 0.95,           // Nucleus sampling threshold
  maxOutputTokens: 1024 // Maximum response length
}
```

**Safety Settings:**
- Harassment: BLOCK_MEDIUM_AND_ABOVE
- Hate Speech: BLOCK_MEDIUM_AND_ABOVE
- Sexually Explicit: BLOCK_MEDIUM_AND_ABOVE
- Dangerous Content: BLOCK_MEDIUM_AND_ABOVE

#### `sendViaBackend(message)`
Routes request through Node.js backend proxy.

#### `clearHistory()`
Clears the conversation history.

#### `getHistory()`
Returns current conversation history.

### Error Handling

Comprehensive error messages for:
- Invalid requests (400)
- Authentication failures (401)
- Rate limiting (429)
- Server errors (500)
- Network issues

---

## 📱 App.jsx

**Location:** `src/App.jsx`

**Purpose:** Main application component that integrates all pieces.

### State Management

```javascript
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);
```

### Features

1. **Component Integration**
   - ThreeScene for background
   - ChatWindow for interface
   - Error notification system

2. **Message Handling**
   - Async message sending
   - Loading state management
   - Error capture and display

3. **Visual Effects**
   - Floating gradient orbs
   - Layered depth with z-index
   - Glassmorphic error notifications

### Error Notification

Appears in top-right corner with:
- Red glassmorphic background
- Icon and message
- Dismiss button
- Auto-slide animation

---

## 🖥️ Backend Server (server/index.js)

**Location:** `server/index.js`

**Purpose:** Optional proxy server for secure API key handling.

### Endpoints

#### GET `/api/health`
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Gemini Chatbot Backend Server is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### POST `/api/chat`
Processes chat messages through Gemini API.

**Request Body:**
```json
{
  "message": "User's message",
  "history": [] // Optional conversation history
}
```

**Response:**
```json
{
  "response": "AI's response",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Middleware

- **CORS**: Enabled for all origins
- **JSON Parser**: For request body parsing
- **Error Handler**: Catches unhandled errors

### Security Features

- API key stored server-side
- CORS configuration
- Request timeout (30 seconds)
- Comprehensive error handling

---

## 🎨 Styling (index.css)

**Location:** `src/index.css`

### Custom Utilities

#### `.scrollbar-thin`
Custom scrollbar styling with neon cyan color.

#### `.glass`
Glassmorphism effect with blur and transparency.

#### `.neon-glow`
Multiple layered box-shadows for neon glow effect.

#### `.text-gradient`
Gradient text from cyan to purple.

### Custom Animations

#### `shimmer`
Creates a moving shimmer effect across elements.

```css
animation: shimmer 3s infinite;
```

---

## 🔧 Configuration Files

### tailwind.config.js

**Custom Theme Extensions:**

**Colors:**
```javascript
neon: {
  blue: '#00d4ff',
  purple: '#b300ff',
  pink: '#ff00ff',
  cyan: '#00fff7',
}
```

**Animations:**
- `float`: Vertical floating motion (6s)
- `pulse-slow`: Slow pulsing effect (4s)
- `glow`: Alternating glow intensity (2s)
- `slide-up`: Slide from bottom with fade (0.3s)
- `fade-in`: Simple fade in (0.5s)

### vite.config.js

**Configuration:**
- React plugin enabled
- Dev server on port 3000
- Auto-open browser

### postcss.config.js

**Plugins:**
- TailwindCSS
- Autoprefixer

---

## 📊 Data Flow

```
User Input → ChatWindow → App.jsx → GeminiClient → Gemini API
                                          ↓
                                    Response
                                          ↓
                            ChatWindow ← App.jsx
```

### With Backend Proxy:

```
User Input → ChatWindow → App.jsx → GeminiClient → Backend Server → Gemini API
                                                          ↓
                                                    Response
                                                          ↓
                                          ChatWindow ← App.jsx
```

---

## 🎯 Performance Tips

1. **Three.js Optimization**
   - Reduce particle count for slower devices
   - Limit geometric shapes
   - Use lower polygon counts

2. **React Optimization**
   - Messages are memoized
   - Refs used for scroll management
   - Efficient state updates

3. **API Optimization**
   - History trimming prevents large payloads
   - Request timeout prevents hanging
   - Error caching reduces retries

---

## 🚀 Future Enhancement Ideas

1. **Streaming Responses**: Implement real-time streaming
2. **Voice Input**: Add Web Speech API
3. **Image Support**: Use Gemini Vision models
4. **Themes**: Add dark/light mode toggle
5. **Persistence**: Save chat history to localStorage
6. **User Profiles**: Multi-user support
7. **File Uploads**: Support document analysis
8. **Export Chat**: Download conversation history

---

**Need more details on a specific component?** Check the inline comments in each file!
