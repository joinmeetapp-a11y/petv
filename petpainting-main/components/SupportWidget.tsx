import React, { useState, useRef, useEffect } from 'react';
import { useAction } from 'convex/react';
import { api } from '../convex/_generated/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface SupportWidgetProps {
  onStartUpload?: () => void;
  onViewGallery?: () => void;
}

export const SupportWidget: React.FC<SupportWidgetProps> = ({ onStartUpload, onViewGallery }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const chat = useAction(api.grok.chat);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when widget opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Greeting message when first opened
  useEffect(() => {
    if (isOpen && !hasGreeted && messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: "Hi there! 🐾 I'm Cayla, your pet portrait assistant! I'd love to help you turn your furry friend into a beautiful watercolor masterpiece. Upload a photo of your pet to get started, or ask me anything about how it works!"
      }]);
      setHasGreeted(true);
    }
  }, [isOpen, hasGreeted, messages.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Prepare conversation history (exclude greeting if it's the first message)
      const conversationHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await chat({
        message: userMessage,
        conversationHistory: conversationHistory,
      });

      setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Oops! I'm having a little trouble right now. Please try again in a moment, or feel free to upload your pet photo to get started! 🐕" 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { label: '📸 Upload Photo', action: onStartUpload },
    { label: '🖼️ View Gallery', action: onViewGallery },
    { label: '💡 Photo Tips', message: 'What are some tips for taking a good pet photo?' },
    { label: '❓ How it works', message: 'How does Pet Painting Store work?' },
  ];

  const handleQuickAction = async (item: typeof quickActions[0]) => {
    if (item.action) {
      item.action();
      setIsOpen(false);
    } else if (item.message) {
      setInputValue(item.message);
      // Trigger form submit
      const userMessage = item.message;
      setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
      setIsLoading(true);
      
      try {
        const conversationHistory = messages.map(msg => ({
          role: msg.role,
          content: msg.content,
        }));

        const response = await chat({
          message: userMessage,
          conversationHistory: conversationHistory,
        });

        setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
      } catch (error) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: "I'm having a little trouble. Please try again!" 
        }]);
      } finally {
        setIsLoading(false);
        setInputValue('');
      }
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isOpen 
            ? 'bg-cream-200 rotate-0' 
            : 'bg-gradient-to-br from-lavender-400 to-lavender-500 animate-pulse hover:animate-none'
        }`}
        aria-label={isOpen ? 'Close support chat' : 'Open support chat'}
      >
        {isOpen ? (
          <svg className="w-6 h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="relative">
            <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.34L2 22l5.66-.97A9.96 9.96 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm-1 15h-1v-1h1v1zm2.07-4.75l-.9.92c-.5.51-.86.97-.86 1.83h-1.5v-.5c0-.61.22-1.17.72-1.67l1.24-1.26c.46-.44.68-1.1.55-1.8a1.99 1.99 0 00-1.39-1.53c-1.11-.31-2.14.32-2.47 1.27-.12.37-.43.59-.82.59H8c-.5 0-.91-.41-.82-.91.26-1.57 1.52-2.89 3.13-3.19 1.77-.33 3.37.6 4.13 2.03.52 1.01.38 2.31-.37 3.22z" />
            </svg>
            {/* Notification dot */}
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-[10px] text-white font-bold">1</span>
            </span>
          </div>
        )}
      </button>

      {/* Chat Widget */}
      <div
        className={`fixed z-50 bg-white shadow-2xl border border-cream-300 overflow-hidden transition-all duration-300 flex flex-col
          inset-0 md:inset-auto md:bottom-24 md:right-6 md:w-[380px] md:max-w-[calc(100vw-48px)] md:rounded-2xl ${
          isOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-lavender-400 to-lavender-500 px-4 py-3 md:px-5 md:py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xl md:text-2xl">🐾</span>
            </div>
            <div className="flex-1">
              <h3 className="text-black font-bold text-base md:text-lg">Cayla</h3>
              <p className="text-lavender-100 text-xs md:text-sm">Your Pet Portrait Assistant</p>
            </div>
            {/* Mobile close button in header */}
            <button 
              onClick={() => setIsOpen(false)}
              className="md:hidden w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
              aria-label="Close chat"
            >
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <div className="p-2 md:p-3 border-b border-cream-300 bg-cream-50/80">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none md:flex-wrap">
              {quickActions.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(item)}
                  className="px-3 py-1.5 text-xs md:text-sm bg-cream-200 hover:bg-cream-300 active:bg-slate-500 text-gray-800 rounded-full transition-colors whitespace-nowrap flex-shrink-0"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 md:h-[320px] overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-3 py-2 md:px-4 md:py-3 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-lavender-400 text-white rounded-br-md'
                    : 'bg-cream-50 text-gray-800 rounded-bl-md'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          
          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-cream-50 px-4 py-3 rounded-2xl rounded-bl-md">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-lavender-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-lavender-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-lavender-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-3 md:p-4 border-t border-cream-300 bg-cream-50/80 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:pb-4">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Cayla anything..."
              className="flex-1 px-3 py-2.5 md:px-4 md:py-3 bg-cream-200 text-black text-base placeholder-slate-400 rounded-xl border border-slate-600 focus:border-lavender-400 focus:outline-none focus:ring-1 focus:ring-lavender-400 transition-colors"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="px-3 py-2.5 md:px-4 md:py-3 bg-lavender-400 hover:bg-lavender-500 active:bg-lavender-600 disabled:bg-cream-300 disabled:cursor-not-allowed text-white rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
