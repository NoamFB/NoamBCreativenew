import { useState, useEffect, useRef } from 'react';
import { Send, X, Sparkles, HelpCircle } from 'lucide-react';

interface AIAssistantProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIAssistant({ isOpen, onToggle }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hi! I\'m your AI assistant. I can help you navigate this portfolio, answer questions about projects, or provide more information. How can I assist you today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const quickQuestions = [
    'What services are offered?',
    'Show me the portfolio',
    'What technologies are used?',
    'How can I get in touch?'
  ];

  const getResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('service') || lowerMessage.includes('offer')) {
      return 'I offer comprehensive web development services including frontend development with React and TypeScript, backend development with Node.js, UI/UX design, full-stack solutions, and consulting. Would you like to know more about any specific service?';
    }

    if (lowerMessage.includes('portfolio') || lowerMessage.includes('project')) {
      return 'The portfolio showcases several impressive projects: an Immersive SaaS Platform with 3D visualizations, an E-Commerce Revolution with AI recommendations, a Mobile Health App with 50K+ users, and a FinTech Analytics Dashboard. Which project would you like to learn more about?';
    }

    if (lowerMessage.includes('technology') || lowerMessage.includes('tech') || lowerMessage.includes('stack')) {
      return 'The tech stack includes React, TypeScript, Next.js, Vue for frontend; Node.js, Python, PostgreSQL, Supabase for backend; and specialized tools like Three.js for 3D, WebGL for graphics, and various AI integrations. Is there a specific technology you\'re interested in?';
    }

    if (lowerMessage.includes('contact') || lowerMessage.includes('reach') || lowerMessage.includes('email')) {
      return 'You can reach out via the contact form on this page, or directly at hello@example.com. Also available on LinkedIn and GitHub. The best way is through the contact form as it ensures the fastest response!';
    }

    if (lowerMessage.includes('experience') || lowerMessage.includes('years')) {
      return 'With 8+ years of professional experience, 50+ successfully delivered projects, and 30+ satisfied clients worldwide, there\'s a proven track record of delivering exceptional results. Would you like to see some client testimonials?';
    }

    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('rate')) {
      return 'Project pricing varies based on scope, complexity, and timeline. The best way to get an accurate quote is to fill out the contact form with details about your project. Free consultations are available to discuss your needs!';
    }

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello! Great to meet you. I\'m here to help you explore this portfolio and answer any questions. What would you like to know?';
    }

    return 'That\'s an interesting question! For detailed information about specific topics, I recommend checking out the relevant sections of the portfolio or reaching out directly through the contact form. Is there anything specific I can help clarify?';
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(input);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
    setTimeout(() => handleSend(), 100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-28 right-8 w-96 h-[600px] z-[950] flex flex-col liquid-glass animate-scale-in shadow-2xl">
      <div className="flex items-center justify-between p-4 border-b border-glass-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-1 to-c-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-accent-2" />
          </div>
          <div>
            <h3 className="font-semibold text-accent-2">AI Assistant</h3>
            <p className="text-xs text-accent-2/60">Always here to help</p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="p-2 hover:bg-c-700 rounded-lg transition-colors"
          aria-label="Close AI assistant"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-c-600 to-c-700 text-accent-2'
                  : 'glass-panel'
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="glass-panel p-3 rounded-lg">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-accent-1 animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-accent-1 animate-pulse delay-75" />
                <div className="w-2 h-2 rounded-full bg-accent-1 animate-pulse delay-150" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="px-4 pb-4 space-y-2">
          <p className="text-xs text-accent-2/60 flex items-center gap-1">
            <HelpCircle className="w-3 h-3" />
            Quick questions:
          </p>
          <div className="grid grid-cols-2 gap-2">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question)}
                className="text-xs glass-panel p-2 hover:border-accent-1 transition-colors text-left"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 border-t border-glass-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 input-field"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
