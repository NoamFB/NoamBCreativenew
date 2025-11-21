import { useState, useEffect, useRef } from 'react';
import { X, Download } from 'lucide-react';

interface TerminalProps {
  onClose: () => void;
}

interface TerminalLine {
  type: 'input' | 'output' | 'error';
  content: string;
}

export default function Terminal({ onClose }: TerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'output', content: 'Welcome to Interactive Terminal v1.0' },
    { type: 'output', content: 'Type "help" for available commands' },
    { type: 'output', content: '' }
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const commands: Record<string, () => string[]> = {
    help: () => [
      'Available commands:',
      '  help       - Show this help message',
      '  about      - Learn about me',
      '  skills     - View my technical skills',
      '  projects   - See my featured projects',
      '  contact    - Get contact information',
      '  resume     - Download my resume',
      '  clear      - Clear the terminal',
      '  exit       - Close the terminal'
    ],
    about: () => [
      'Full-Stack Developer & Designer',
      '',
      'Passionate about creating exceptional digital experiences',
      'that combine technical excellence with creative vision.',
      '',
      '8+ years of experience in web development',
      '50+ successful projects delivered',
      '30+ satisfied clients worldwide'
    ],
    skills: () => [
      'Technical Skills:',
      '',
      '  Frontend:  React, TypeScript, Next.js, Vue, Tailwind CSS',
      '  Backend:   Node.js, Python, PostgreSQL, Supabase',
      '  Design:    Figma, Adobe XD, UI/UX, Prototyping',
      '  DevOps:    Git, Docker, CI/CD, AWS, Vercel',
      '  Special:   WebGL, Three.js, Animations, AI Integration'
    ],
    projects: () => [
      'Featured Projects:',
      '',
      '  1. Immersive SaaS Platform - TechCorp Inc',
      '     Next-gen collaboration with 3D visualizations',
      '',
      '  2. E-Commerce Revolution - Retail Giant',
      '     AI-powered shopping with AR previews',
      '',
      '  3. Mobile Health App - HealthTech Startup',
      '     Real-time monitoring with 50K+ users',
      '',
      '  4. FinTech Dashboard - Financial Services',
      '     Real-time analytics processing 10M+ data points'
    ],
    contact: () => [
      'Contact Information:',
      '',
      '  Email:     hello@example.com',
      '  LinkedIn:  linkedin.com/in/yourprofile',
      '  GitHub:    github.com/yourprofile',
      '  Portfolio: yourportfolio.com',
      '',
      'Feel free to reach out for collaborations or inquiries!'
    ],
    resume: () => {
      window.open('#', '_blank');
      return ['Opening resume...'];
    },
    clear: () => {
      setLines([]);
      return [];
    },
    exit: () => {
      onClose();
      return ['Goodbye!'];
    }
  };

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    setLines(prev => [...prev, { type: 'input', content: `$ ${cmd}` }]);

    if (!trimmedCmd) {
      setLines(prev => [...prev, { type: 'output', content: '' }]);
      return;
    }

    if (commands[trimmedCmd]) {
      const output = commands[trimmedCmd]();
      output.forEach(line => {
        setLines(prev => [...prev, { type: 'output', content: line }]);
      });
    } else {
      setLines(prev => [
        ...prev,
        { type: 'error', content: `Command not found: ${trimmedCmd}` },
        { type: 'output', content: 'Type "help" for available commands' }
      ]);
    }

    setLines(prev => [...prev, { type: 'output', content: '' }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setHistory(prev => [...prev, input]);
    setHistoryIndex(-1);
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= history.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(history[newIndex]);
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[900] flex items-center justify-center p-4 bg-c-900/95 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-4xl h-[600px] flex flex-col liquid-glass animate-scale-in">
        <div className="flex items-center justify-between p-4 border-b border-glass-border">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-4 text-sm font-mono text-accent-2/70">terminal@portfolio:~</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-c-700 rounded-lg transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 font-mono text-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line, index) => (
            <div
              key={index}
              className={`mb-1 ${
                line.type === 'input'
                  ? 'text-accent-1'
                  : line.type === 'error'
                  ? 'text-red-400'
                  : 'text-accent-2/80'
              }`}
            >
              {line.content}
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <span className="text-accent-1">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-accent-2"
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
