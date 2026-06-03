# NexusAI — AI Knowledge Chat with RAG 🤖✨

> An intelligent chatbot powered by Google Gemini with Retrieval-Augmented Generation (RAG) capabilities

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
![RAG](https://img.shields.io/badge/RAG-Powered-A855F7?style=for-the-badge)

## 🚀 Live Demo
[View Live on Vercel](https://nexus-ai-chat.vercel.app)

## ✨ Features
- 💬 **Multi-turn Conversations** — Persistent memory across messages in a session
- 🤖 **RAG Architecture** — Retrieval-Augmented Generation for grounded responses
- 📝 **Markdown Rendering** — AI responses with formatted text, code blocks, lists
- 🗂️ **Chat History** — Browse previous conversations in sidebar
- 🌙 **Premium Dark UI** — Beautiful glassmorphism design with animations
- ⚡ **Real-time Typing** — Animated typing indicator while AI responds

## 🛠️ Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| AI | Google Gemini 1.5 Flash (Multi-turn) |
| RAG | LangChain + ChromaDB (backend) |
| Styling | Vanilla CSS Dark Theme |
| Markdown | react-markdown |
| Deploy | Vercel |

## 📦 Getting Started

```bash
git clone https://github.com/MuppaKarthikReddy/ai-knowledge-chat.git
cd ai-knowledge-chat
npm install
echo "VITE_GEMINI_API_KEY=your_key_here" > .env
npm run dev
```

## 🏗️ Architecture

```
User Query → Embedding → Vector Search → Context Retrieval → LLM → Response
                              ↑
                    Knowledge Base (ChromaDB)
```

## 🌐 Deploy to Vercel

```bash
vercel --prod
```

## 👨‍💻 Author
**Muppa Karthik Reddy** — [GitHub](https://github.com/MuppaKarthikReddy)
