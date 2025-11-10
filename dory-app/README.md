# Dory - AI Journaling Companion 🐠

A warm and supportive AI journaling app that helps you process thoughts, emotions, and experiences through reflective conversation.

![Dory App](https://img.shields.io/badge/React-18.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Vite](https://img.shields.io/badge/Vite-7.0-purple)

## ✨ Features

### Current (v1.0 - MVP)

- **🤖 AI Conversations**: Chat with Dory powered by GPT-4o-mini
- **💭 Memory System**: Automatic memory storage and retrieval (browser localStorage)
- **📝 Beautiful UI**: Mobile-first design with warm, calming colors
- **📊 Smart Summaries**: AI-generated reflections, insights, and goals after each entry
- **💡 Writing Prompts**: Get suggestions when you're not sure what to write
- **🎯 Goal Extraction**: Automatically identify and track goals from conversations
- **🔒 Safety Features**: Basic crisis detection and resource recommendations
- **📱 Responsive Design**: Optimized for mobile (320px - 428px width)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone and navigate to the project**
   ```bash
   cd dory-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your OpenAI API key:
   ```env
   VITE_OPENAI_API_KEY=sk-your-openai-api-key-here
   VITE_USER_ID=demo_user
   ```

   **⚠️ Important Security Note**: The current setup uses `dangerouslyAllowBrowser: true` in the OpenAI client for development purposes. For production, you **must** move API calls to a backend server to keep your API keys secure.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5174/` (or the port shown in your terminal)

## 🎯 How to Use

### 1. Start Journaling
- Type your thoughts in the input area
- Press Enter or click outside the input to send
- Dory will respond with thoughtful questions and reflections

### 2. Explore Features
- **💭 Memories**: Click the menu icon (☰) to view past memories
- **💡 Prompts**: Click "Suggest" for writing prompt ideas
- **📊 Summary**: Click "Finish Entry" to generate a summary with insights and goals

### 3. Navigate the App
Use the bottom tab bar to explore:
- **📝 Journal**: Main conversation interface (active)
- **💡 Insights**: Pattern recognition (coming soon)
- **🎯 Goals**: Track your goals (coming soon)
- **📚 Past**: View previous entries (coming soon)

## 🏗️ Architecture

### Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 7
- **AI**: OpenAI GPT-4o-mini
- **Memory**: Browser localStorage (production: use mem0 on backend)
- **Styling**: CSS-in-JS with design tokens

### Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI (MemoryChip, LoadingDots)
│   ├── journal/          # Journal components (ConversationArea, MessageBubble, InputArea)
│   ├── layout/           # App layout (Header, TabBar, MemorySidebar)
│   └── summary/          # Summary screen
├── screens/              # Main app screens
├── services/
│   ├── api.ts           # Main API integration layer
│   ├── dory.ts          # OpenAI GPT integration
│   └── memory.ts        # mem0 memory service
├── styles/
│   ├── theme.ts         # Design system tokens
│   └── global.css       # Global styles
└── types/               # TypeScript definitions
```

### How It Works

1. **User sends message** → Saved to conversation history
2. **API searches memories** → localStorage keyword search for past conversations
3. **Dory generates response** → GPT-4o-mini with system prompt + memories
4. **Conversation continues** → Context is maintained
5. **User finishes entry** → Full conversation saved to localStorage
6. **Summary generated** → GPT-4o-mini extracts insights, goals, moods, topics

**Note**: The current memory system uses browser localStorage for simplicity. For production with semantic memory search, implement a backend using [mem0](https://mem0.ai/).

## 🎨 Design Philosophy

### Dory's Response Style

- **Brief**: 2-4 sentences (~40-60 words)
- **One question max**: Never overwhelm with multiple questions
- **Validate first**: Acknowledge feelings before probing deeper
- **Mirror language**: Use the user's own words and metaphors
- **Suggest, don't prescribe**: "Maybe", "could", "might" not "should"

### Therapeutic Approach

- **CBT-informed**: Explore thinking patterns and assumptions
- **Positive Affect Journaling**: Amplify meaningful moments
- **Normalize experiences**: "It's completely understandable to feel..."
- **Small steps**: Encourage concrete, achievable actions
- **Boundaries**: Tool for reflection, not therapy replacement

## 📚 Documentation

- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) - Technical overview and roadmap
- [CLAUDE.md](../CLAUDE.md) - Complete AI behavior specifications
- [dory-ui-spec.md](../dory-ui-spec.md) - Detailed UI/UX specifications

## 🔧 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `VITE_OPENAI_API_KEY` | OpenAI API key | Yes | - |
| `VITE_USER_ID` | User identifier for mem0 | No | `demo_user` |

## 🗺️ Roadmap

### Phase 2 (Next)
- [ ] Voice input with transcription
- [ ] Image OCR for handwritten notes
- [ ] Guardrails AI integration for advanced safety
- [ ] Persistent storage (IndexedDB/backend)
- [ ] Past entries browser with search

### Phase 3
- [ ] Insights visualization (patterns, trends)
- [ ] Goals tracking and check-ins
- [ ] Weekly/monthly summaries
- [ ] Share functionality
- [ ] Multiple conversation threads

### Phase 4 (Polish)
- [ ] Smooth animations and transitions
- [ ] Offline support
- [ ] Progressive Web App (PWA)
- [ ] Enhanced accessibility
- [ ] Performance optimizations

## 🐛 Troubleshooting

### "API key not found" error
- Make sure you created a `.env` file in the `dory-app` directory
- Verify your API key is correct and starts with `sk-`
- Restart the dev server after changing `.env`

### Memory not persisting
- Memories are stored in browser localStorage
- Clearing browser data will reset memories
- Each browser/device has separate memory storage

### Development server not starting
- Check if port 5173/5174 is available
- Try running `npm install` again
- Delete `node_modules` and reinstall if issues persist

## 🤝 Contributing

This is a reference implementation. When extending:

1. Follow the design system in `src/styles/theme.ts`
2. Use TypeScript types from `src/types/index.ts`
3. Match Dory's warm, supportive tone (see CLAUDE.md)
4. Test on mobile viewport (320px - 428px)
5. Ensure accessibility (ARIA labels, keyboard navigation)

## 🔐 Security & Privacy

**Current Status (Development)**
- OpenAI API calls are made from the browser (⚠️ not secure for production)
- Conversations stored in browser localStorage
- Simple keyword-based memory search
- No cloud sync or account system

**For Production**
- **Critical**: Move all OpenAI API calls to a backend server
- Implement mem0 on backend for semantic memory search
- Add proper authentication and user accounts
- Encrypt stored conversations
- Implement cloud sync
- Add data export functionality
- Implement proper GDPR/privacy compliance

## 📄 License

[Add your license here]

## 🙏 Acknowledgments

- UI inspired by [Rosebud.app](https://rosebud.app)
- Built with [OpenAI GPT-4o-mini](https://platform.openai.com/)
- Memory powered by [mem0](https://mem0.ai/)
- Design principles based on CBT and Positive Affect Journaling

---

**Made with ❤️ for mindful reflection and personal growth**
