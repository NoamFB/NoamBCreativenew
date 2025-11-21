import { ArrowRight, Download, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPortfolio = () => {
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-c-800/20 to-c-900 pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8">
              <Sparkles className="w-4 h-4 text-accent-1" />
              <span className="text-sm font-medium text-accent-1">Available for new projects</span>
            </div>
          </div>

          <h1 className="animate-slide-up stagger-1 glow-text mb-6">
            Crafting Digital
            <br />
            <span className="text-gradient">Experiences That Matter</span>
          </h1>

          <p className="text-xl md:text-2xl text-accent-2/80 mb-12 max-w-2xl mx-auto animate-slide-up stagger-2">
            Full-stack developer and designer specializing in creating immersive, high-performance web experiences that blend creativity with cutting-edge technology
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up stagger-3">
            <button
              onClick={scrollToContact}
              className="btn-primary group"
            >
              Start a Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={scrollToPortfolio}
              className="btn-secondary"
            >
              View My Work
            </button>

            <button
              onClick={() => window.open('#', '_blank')}
              className="btn-secondary"
            >
              <Download className="w-5 h-5" />
              Resume
            </button>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in stagger-4">
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '8+', label: 'Years Experience' },
              { value: '30+', label: 'Happy Clients' },
              { value: '99%', label: 'Satisfaction Rate' }
            ].map((stat, index) => (
              <div key={index} className="glass-panel p-6 card-hover">
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-accent-2/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-accent-1/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-1 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
