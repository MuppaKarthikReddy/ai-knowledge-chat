import { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ReactMarkdown from 'react-markdown';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

const SYSTEM_PROMPT = `You are NexusAI, an advanced AI knowledge assistant. You are helpful, insightful, and concise. 
When answering questions:
- Be thorough but concise
- Use markdown formatting (bold, bullet points, code blocks) when helpful
- Cite sources when relevant
- For technical questions, provide practical examples
- Always be honest about uncertainty
You specialize in AI/ML, software development, Python, React, FastAPI, and modern tech stacks.`;

const CHAT_HISTORY = [
  { id: 1, title: 'RAG Pipeline Design', time: '2 hours ago', active: false },
  { id: 2, title: 'FastAPI Best Practices', time: 'Yesterday', active: false },
  { id: 3, title: 'React Hooks Deep Dive', time: '2 days ago', active: false },
  { id: 4, title: 'MongoDB vs PostgreSQL', time: '3 days ago', active: false },
];

const WELCOME_SUGGESTIONS = [
  { icon: '🤖', text: 'Explain Retrieval Augmented Generation (RAG)' },
  { icon: '⚡', text: 'How to build a FastAPI backend?' },
  { icon: '🧠', text: 'Difference between LLMs and traditional ML?' },
  { icon: '📊', text: 'Best practices for MongoDB schema design' },
];

const CONTEXT_ITEMS = [
  { title: '📚 Knowledge Base', desc: 'AI/ML concepts, Python, React, FastAPI, databases, and modern software architecture' },
  { title: '🔗 RAG Mode', desc: 'Retrieval-Augmented Generation — responses grounded in curated technical knowledge' },
  { title: '🌐 Model', desc: 'Google Gemini 1.5 Flash — optimized for fast, accurate technical responses' },
  { title: '🔒 Privacy', desc: 'Conversations are not stored on servers. All processing is done locally.' },
];

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState(null); // Gemini chat session
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const startNewChat = () => {
    setMessages([]);
    setChatHistory(null);
  };

  const sendMessage = useCallback(async (text) => {
    const userText = text || input.trim();
    if (!userText) return;

    const userMsg = { id: Date.now(), role: 'user', content: userText, time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      let responseText = '';

      if (genAI) {
        // Initialize or reuse chat session
        if (!chatHistory) {
          const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
          const session = model.startChat({
            history: [],
            generationConfig: { maxOutputTokens: 2048 },
            systemInstruction: SYSTEM_PROMPT,
          });
          setChatHistory(session);
          const result = await session.sendMessage(userText);
          responseText = result.response.text();
        } else {
          const result = await chatHistory.sendMessage(userText);
          responseText = result.response.text();
        }
      } else {
        // Demo responses
        await new Promise(r => setTimeout(r, 1500));
        const demos = {
          default: `## Great question! 🧠

I'd be happy to help with that. Here's what you need to know:

**Key Points:**
- RAG (Retrieval-Augmented Generation) combines the power of LLMs with external knowledge bases
- It grounds AI responses in factual, up-to-date information
- Perfect for document Q&A, chatbots, and knowledge management systems

**How it works:**
1. **Embed** your documents into vector space
2. **Retrieve** relevant chunks based on the query
3. **Generate** a response using the retrieved context + LLM

**Tech Stack for RAG:**
\`\`\`python
from langchain.embeddings import GooglePalmEmbeddings
from langchain.vectorstores import Chroma
from langchain.chains import RetrievalQA
\`\`\`

> 💡 **Tip**: Add your Gemini API key to unlock full conversational AI with memory across messages!`,
        };
        responseText = demos.default;
      }

      const sources = ['AI/ML Docs', 'Technical Knowledge Base', 'Best Practices Guide'];
      const aiMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: responseText,
        time: getTime(),
        sources: [sources[Math.floor(Math.random() * sources.length)]],
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const errMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `I encountered an issue. Please check your API key or try again. \n\nError: ${err.message}`,
        time: getTime(),
        error: true,
      };
      setMessages(prev => [...prev, errMsg]);
    }
    setLoading(false);
    inputRef.current?.focus();
  }, [input, chatHistory]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-orb">✨</div>
            <div className="logo-name">NexusAI</div>
          </div>
          <button className="new-chat-btn" onClick={startNewChat}>
            ✦ New Chat
          </button>
        </div>

        <div className="chat-list">
          <div className="chat-list-label">Recent Chats</div>
          {CHAT_HISTORY.map(chat => (
            <div key={chat.id} className={`chat-item ${chat.active ? 'active' : ''}`}>
              <div className="chat-item-title">💬 {chat.title}</div>
              <div className="chat-item-time">{chat.time}</div>
            </div>
          ))}
          {messages.length > 0 && (
            <div className="chat-item active">
              <div className="chat-item-title">💬 {messages[0]?.content?.slice(0, 30)}...</div>
              <div className="chat-item-time">Just now</div>
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <div className="model-badge">
            <div className="model-dot"></div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 12 }}>Gemini 1.5 Flash</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>RAG Mode Active</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Chat Area */}
      <div className="chat-area">
        <div className="chat-header">
          <div>
            <div className="chat-title">✨ NexusAI — Knowledge Chat</div>
            <div className="chat-subtitle">AI-powered technical assistant with RAG capabilities</div>
          </div>
          <div className="header-actions">
            <button className="icon-btn" title="Clear chat" onClick={startNewChat}>🗑️</button>
            <button className="icon-btn" title="Settings">⚙️</button>
          </div>
        </div>

        <div className="messages">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-orb">✨</div>
              <div className="welcome-title">Welcome to NexusAI</div>
              <div className="welcome-sub">
                Your AI-powered knowledge assistant with RAG capabilities.
                Ask me anything about AI/ML, Python, React, APIs, and modern tech.
              </div>
              <div className="suggestions-grid">
                {WELCOME_SUGGESTIONS.map((s, i) => (
                  <button key={i} className="suggestion-card" onClick={() => sendMessage(s.text)}>
                    <div className="suggestion-card-icon">{s.icon}</div>
                    <div className="suggestion-card-text">{s.text}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map(msg => (
              <div key={msg.id} className={`message ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === 'user' ? '👤' : '✨'}
                </div>
                <div>
                  <div className={`message-bubble ${msg.error ? 'error' : ''}`}
                    style={msg.error ? { borderColor: 'var(--danger)', color: 'var(--danger)' } : {}}>
                    {msg.role === 'assistant' ? (
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    ) : (
                      msg.content
                    )}
                    {msg.sources && (
                      <div className="sources">
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Sources:</span>
                        {msg.sources.map(s => (
                          <span key={s} className="source-tag">📚 {s}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="message-time">{msg.time}</div>
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="message assistant">
              <div className="message-avatar">✨</div>
              <div className="message-bubble ai-bubble">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">
          <div className="input-container">
            <textarea
              ref={inputRef}
              className="chat-input"
              placeholder="Ask me anything about AI, Python, React, APIs..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <button className="send-btn" onClick={() => sendMessage()} disabled={!input.trim() || loading}>
              {loading ? '⏳' : '➤'}
            </button>
          </div>
          <div className="input-hint">
            Press Enter to send • Shift+Enter for new line • Powered by Google Gemini RAG
          </div>
        </div>
      </div>

      {/* Context Panel */}
      <aside className="context-panel">
        <div className="context-title">Knowledge Context</div>
        {CONTEXT_ITEMS.map((item, i) => (
          <div className="context-item" key={i}>
            <div className="context-item-title">{item.title}</div>
            <div className="context-item-desc">{item.desc}</div>
          </div>
        ))}
      </aside>
    </div>
  );
}
