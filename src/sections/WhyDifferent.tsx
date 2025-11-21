import { Heart, Lightbulb, Target, Users } from 'lucide-react';

export default function WhyDifferent() {
  const differentiators = [
    {
      icon: <Heart className="w-10 h-10" />,
      title: 'Passionate Craftsmanship',
      description: 'Every project is a work of art. I don\'t just write code - I craft experiences with attention to every detail, from pixel-perfect designs to elegant code architecture.'
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: 'Innovation-Driven',
      description: 'I stay ahead of the curve, constantly exploring new technologies and techniques to deliver cutting-edge solutions that give you a competitive advantage.'
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Results-Focused',
      description: 'Your success is my success. I measure my work by the impact it creates - higher engagement, better conversions, happier users, and measurable business growth.'
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Collaborative Partnership',
      description: 'I believe in true collaboration. Your vision combined with my expertise creates magic. Open communication, transparency, and shared goals drive every project.'
    }
  ];

  return (
    <section id="why-different" className="section relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="animate-fade-in mb-6">Why I'm Different</h2>
          <p className="text-xl text-accent-2/80 animate-fade-in stagger-1">
            It's not just about what I do - it's about how I do it and why it matters
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {differentiators.map((item, index) => (
            <div
              key={index}
              className={`glass-panel p-8 card-hover animate-slide-up stagger-${(index % 2) + 1}`}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent-1 to-c-600 flex items-center justify-center mb-6 text-accent-2">
                {item.icon}
              </div>
              <h3 className="text-2xl mb-4">{item.title}</h3>
              <p className="text-accent-2/75 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto liquid-glass p-12 text-center animate-fade-in">
          <h3 className="text-3xl mb-6 text-gradient">The Bottom Line</h3>
          <p className="text-xl text-accent-2/85 leading-relaxed mb-8">
            When you work with me, you're not just hiring a developer - you're gaining a dedicated partner who's invested in your success. I bring technical excellence, creative vision, and a genuine commitment to delivering exceptional results that exceed your expectations.
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Let's Create Something Amazing
          </button>
        </div>
      </div>
    </section>
  );
}
