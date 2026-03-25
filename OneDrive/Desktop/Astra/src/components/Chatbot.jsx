import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { mockAlerts } from '../pages/LiveMap';

const initialMessages = [
  { id: 1, sender: 'bot', text: 'Hello! I am Astra AI. I can assist you with real-time disaster alerts, weather updates, and emergency protocols. How can I help you today?' },
];

export default function Chatbot() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let botResponse = 'I am currently monitoring global systems. Please check the Live Map or Forecast for nearby updates.';
      const lowerInput = userMessage.text.toLowerCase();
      
      if (lowerInput.includes('earthquake')) {
        const eqAlerts = mockAlerts.filter(a => a.type.toLowerCase().includes('earthquake'));
        if (eqAlerts.length > 0) {
           botResponse = `Yes, there is currently an Earthquake alert in ${eqAlerts[0].location} (Severity: ${eqAlerts[0].severity}). Would you like me to pull up the live satellite feed?`;
        } else {
           botResponse = 'There are no active earthquake alerts on the live map right now.';
        }
      } else if (lowerInput.includes('map') || lowerInput.includes('alert') || lowerInput.includes('live')) {
        if (mockAlerts.length > 0) {
          botResponse = `I see ${mockAlerts.length} active alerts on the Live Map right now. The latest are: ` + mockAlerts.map(a => `${a.type} in ${a.location} (${a.severity} severity)`).join(', ') + '.';
        } else {
          botResponse = 'The live map is currently clear. No active disaster alerts detected!';
        }
      } else if (lowerInput.includes('weather') || lowerInput.includes('forecast')) {
        botResponse = 'Based on your location (Mumbai), there are Heavy Thunderstorms with a Severe Thunderstorm Warning active until 8:00 PM.';
      } else if (lowerInput.includes('fake') || lowerInput.includes('news')) {
        botResponse = 'You can paste any unverified social media text into the Detection tab, and our systems will cross-reference it with trusted news APIs.';
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  if (location.pathname === '/') return null;

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-brand-600 text-white shadow-lg shadow-brand-500/30 flex items-center justify-center ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare className="w-7 h-7" />
        {/* Unread dot */}
        <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900 animate-pulse" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] h-[550px] max-h-[80vh] flex flex-col bg-slate-900/90 backdrop-blur-2xl border border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-700/50 bg-slate-900/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center border border-brand-500/30">
                    <Bot className="w-6 h-6 text-brand-400" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
                </div>
                <div>
                  <h3 className="text-white font-bold tracking-tight">Astra AI</h3>
                  <p className="text-xs text-emerald-400 font-medium tracking-wider uppercase">Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id}
                  className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 border border-slate-700">
                      <Bot className="w-4 h-4 text-brand-400" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-brand-600 text-white rounded-br-none shadow-md shadow-brand-500/10'
                        : 'bg-slate-800 border border-slate-700/50 text-slate-200 rounded-bl-none shadow-md'
                    }`}
                  >
                    <p className="text-[15px] leading-relaxed block">{msg.text}</p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 border border-slate-700">
                    <Bot className="w-4 h-4 text-brand-400" />
                  </div>
                  <div className="bg-slate-800 border border-slate-700/50 text-slate-200 px-4 py-4 rounded-2xl rounded-bl-none shadow-md flex items-center gap-1.5">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-slate-400" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-slate-400" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 rounded-full bg-slate-400" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-900 border-t border-slate-800">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Astra AI..."
                  className="w-full bg-slate-800 text-white placeholder-slate-400 border border-slate-700 rounded-full pl-5 pr-14 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-transparent transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 p-2 bg-brand-600 rounded-full text-white hover:bg-brand-500 disabled:opacity-50 disabled:hover:bg-brand-600 transition-colors flex items-center justify-center"
                >
                  <Send className="w-4 h-4 -ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
