import React, { useState, useRef, useEffect, useContext } from 'react';
import { Send, Bot, MessageCircle, Sparkles, X } from 'lucide-react';
import { DataContext } from '../context/DataContext';

const ChatBot = () => {
  const { data } = useContext(DataContext);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! 👋 I'm VendorAI, your intelligent business assistant. I have access to your business data. Ask me anything about your sales, trends, products, or get strategic recommendations!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Call backend API with proper format
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          history: messages.map((m) => ({ 
            role: m.sender === 'user' ? 'user' : 'assistant', 
            parts: m.text 
          }))
        })
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage = {
          id: Date.now() + 1,
          text: data.response || "I'm analyzing your data. Let me help you with actionable insights!",
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        throw new Error('API error');
      }
    } catch (error) {
      console.error('Error:', error);
      // Fallback response
      const botMessage = {
        id: Date.now() + 1,
        text: "I'm processing your question. Please provide more details about what you'd like to know!",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    '📊 Show me my top products',
    '💡 What are my recommendations?',
    '📈 How is my business performing?',
    '🎯 Help with pricing strategy'
  ];

  const handleQuickQuestion = (question) => {
    setInput(question);
    // Auto-submit
    setTimeout(() => {
      setInput('');
      const userMessage = {
        id: Date.now(),
        text: question,
        sender: 'user',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, userMessage]);
      setLoading(true);
      // Simulate response
      setTimeout(() => {
        setMessages((prev) => [...prev, {
          id: Date.now() + 1,
          text: "That's a great question! I'm analyzing your data to provide the best insights...",
          sender: 'bot',
          timestamp: new Date()
        }]);
        setLoading(false);
      }, 1000);
    }, 100);
  };

  return (
    <div className="main-content" style={{ padding: 0, background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
      <div style={{ 
        display: 'flex', 
        height: 'calc(100vh - 60px)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative background */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0
        }}></div>
        
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(5, 150, 105, 0.06) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0
        }}></div>

        {/* Chat Container */}
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          position: 'relative',
          zIndex: 1
        }}>
          
          {/* Header */}
          <div style={{
            padding: '2rem',
            background: 'rgba(255, 255, 255, 0.8)',
            borderBottom: '1px solid rgba(212, 132, 92, 0.15)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #d4845c 0%, #f4a261 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Sparkles size={28} color="white" />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#1a1a1a' }}>
                VendorAI Assistant
              </h1>
              <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                Your intelligent business companion
              </p>
            </div>
          </div>

          {/* Messages Area */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            scrollBehavior: 'smooth'
          }}>
            {messages.length === 0 ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                textAlign: 'center',
                gap: '1.5rem'
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, rgba(212, 132, 92, 0.1) 0%, rgba(244, 162, 97, 0.1) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <MessageCircle size={48} color="#d4845c" />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
                  Start a Conversation
                </h2>
                <p style={{ color: '#6b7280', maxWidth: '300px', margin: 0 }}>
                  Ask me anything about your business, analytics, or get AI-powered recommendations
                </p>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  style={{
                    display: 'flex',
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                    marginBottom: '0.5rem'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    gap: '0.75rem',
                    alignItems: 'flex-end',
                    maxWidth: '70%',
                    flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
                  }}>
                    {message.sender === 'bot' && (
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #d4845c 0%, #f4a261 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Bot size={16} color="white" />
                      </div>
                    )}
                    <div style={{
                      padding: '1rem 1.25rem',
                      borderRadius: '16px',
                      background: message.sender === 'user'
                        ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
                        : '#ffffff',
                      color: message.sender === 'user' ? 'white' : '#0f172a',
                      borderLeft: message.sender === 'bot' ? '3px solid #2563eb' : 'none',
                      boxShadow: message.sender === 'user'
                        ? '0 4px 12px rgba(37, 99, 235, 0.25)'
                        : '0 2px 8px rgba(0, 0, 0, 0.05)',
                      wordBreak: 'break-word'
                    }}>
                      {message.text}
                    </div>
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div style={{
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #d4845c 0%, #f4a261 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={16} color="white" />
                </div>
                <div style={{
                  padding: '1rem 1.25rem',
                  borderRadius: '16px',
                  background: '#f5f1e8',
                  display: 'flex',
                  gap: '0.5rem',
                  alignItems: 'center'
                }}>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#2563eb',
                    animation: 'bounce 1.4s infinite'
                  }}></div>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#2563eb',
                    animation: 'bounce 1.4s infinite 0.2s'
                  }}></div>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#2563eb',
                    animation: 'bounce 1.4s infinite 0.4s'
                  }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div style={{
              padding: '0 2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '0.75rem',
              marginBottom: '1rem'
            }}>
              {quickQuestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(question)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    border: 'none',
                    background: '#ffffff',
                    color: '#0f172a',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    transition: 'all 0.2s',
                    borderLeft: '3px solid #2563eb',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(29, 78, 216, 0.08) 100%)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#ffffff';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div style={{
            padding: '1.5rem 2rem',
            background: 'rgba(255, 255, 255, 0.8)',
            borderTop: '1px solid rgba(37, 99, 235, 0.15)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            gap: '0.75rem'
          }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything about your business..."
              disabled={loading}
              style={{
                flex: 1,
                padding: '0.875rem 1.25rem',
                borderRadius: '12px',
                border: '1px solid rgba(37, 99, 235, 0.2)',
                fontSize: '0.95rem',
                fontFamily: 'inherit',
                background: '#ffffff',
                color: '#0f172a',
                outline: 'none',
                transition: 'all 0.2s'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#2563eb';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.2)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              style={{
                padding: '0.875rem 1.5rem',
                borderRadius: '12px',
                border: 'none',
                background: loading ? '#cbd5e1' : 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                color: 'white',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)', e.currentTarget.style.boxShadow = '0 8px 16px rgba(37, 99, 235, 0.3)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)', e.currentTarget.style.boxShadow = 'none')}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-8px); }
        }
        
        div::-webkit-scrollbar {
          width: 8px;
        }
        div::-webkit-scrollbar-track {
          background: transparent;
        }
        div::-webkit-scrollbar-thumb {
          background: rgba(37, 99, 235, 0.3);
          border-radius: 4px;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(37, 99, 235, 0.5);
        }
      `}</style>
    </div>
  );
};

export default ChatBot;
