
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import { createBarberChat } from '../services/gemini';
import { GenerateContentResponse } from '@google/genai';
import { Language } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Chatbot: React.FC<{ lang: Language }> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const greetings: Record<Language, string> = {
    en: "Welcome to Iron & Ember. I'm Ember. How can I help you today?",
    ru: "Добро пожаловать в Iron & Ember. Я Эмбер. Чем я могу вам помочь сегодня?",
    es: "Bienvenido a Iron & Ember. Soy Ember. ¿Cómo puedo ayudarte hoy?",
    fr: "Bienvenue chez Iron & Ember. Je suis Ember. Comment puis-je vous aider aujourd'hui?"
  };

  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: greetings[lang] }
  ]);

  useEffect(() => {
    setMessages([{ role: 'model', text: greetings[lang] }]);
  }, [lang]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatRef.current) {
      chatRef.current = createBarberChat();
    }
  }, [isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const chat = chatRef.current;
      // Inject language context into message
      const langPrompt = `(Answer in ${lang === 'en' ? 'English' : lang === 'ru' ? 'Russian' : lang === 'es' ? 'Spanish' : 'French'}) ${userMessage}`;
      const responseStream = await chat.sendMessageStream({ message: langPrompt });
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        fullResponse += c.text || '';
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = fullResponse;
          return newMessages;
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Error connecting. Try calling (403) 555-0123." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 z-[60] md:bottom-8 md:right-8">
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[90vw] md:w-96 h-[500px] bg-[#161d1b] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="p-4 bg-[#c0a080] text-[#0f1412] flex items-center justify-between">
            <span className="font-serif font-bold">Ember Concierge</span>
            <button onClick={() => setIsOpen(false)}><X size={20} /></button>
          </div>
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-[#c0a080] text-[#0f1412]' : 'bg-[#0f1412] text-gray-300'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="p-4 bg-[#0f1412]">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-[#161d1b] border border-white/10 rounded-full py-2 px-4 text-sm text-white focus:outline-none"
              placeholder="..."
            />
          </form>
        </div>
      )}
      <button onClick={() => setIsOpen(!isOpen)} className="w-14 h-14 rounded-full bg-[#c0a080] text-[#0f1412] flex items-center justify-center shadow-2xl">
        <MessageSquare size={28} />
      </button>
    </div>
  );
};

export default Chatbot;
