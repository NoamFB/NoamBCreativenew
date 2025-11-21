import { useState, useEffect } from 'react';
import { Menu, X, Terminal as TerminalIcon } from 'lucide-react';

interface HeaderProps {
  onTerminalClick: () => void;
}

export default function Header({ onTerminalClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#my-way', label: 'My Story' },
    { href: '#skills', label: 'Skills' },
    { href: '#what-i-offer', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#clients', label: 'Clients' },
    { href: '#contact', label: 'Contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[800] transition-all duration-500 ${
          isScrolled
            ? 'glass-panel py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="text-2xl font-bold text-gradient transition-all hover:scale-105"
            >
              Portfolio
            </a>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="relative group text-sm font-medium text-accent-2 hover:text-accent-1 transition-colors"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-1 group-hover:w-full transition-all duration-300" />
                </a>
              ))}

              <button
                onClick={onTerminalClick}
                className="p-2 rounded-lg glass-panel hover:scale-110 transition-transform"
                aria-label="Open Terminal"
              >
                <TerminalIcon className="w-5 h-5" />
              </button>
            </nav>

            <button
              className="md:hidden p-2 text-accent-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[799] bg-c-900/95 backdrop-blur-xl md:hidden animate-fade-in">
          <nav className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className={`text-2xl font-medium text-accent-2 hover:text-accent-1 transition-all animate-slide-down stagger-${index + 1}`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                onTerminalClick();
                setIsMobileMenuOpen(false);
              }}
              className="btn-primary mt-4"
            >
              <TerminalIcon className="w-5 h-5" />
              Open Terminal
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
