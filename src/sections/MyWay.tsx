import { Code, Palette, Rocket, Target } from 'lucide-react';

export default function MyWay() {
  const journey = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'The Spark',
      description: 'It started with curiosity - how do these digital worlds come alive? From sketching interfaces to building my first website, I was hooked on the magic of creation.'
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'The Craft',
      description: 'Years of honing my skills across frontend, backend, and design. Every project taught me something new, every challenge made me better.'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'The Purpose',
      description: 'I discovered that great technology serves people. My mission evolved: create experiences that don\'t just work - they delight, engage, and make a difference.'
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'The Journey',
      description: 'Today, I combine technical excellence with creative vision to build products that push boundaries and exceed expectations. This is just the beginning.'
    }
  ];

  return (
    <section id="my-way" className="section bg-gradient-to-b from-c-900 to-c-800">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="animate-fade-in mb-6">My Way, My Story</h2>
          <p className="text-xl text-accent-2/80 animate-fade-in stagger-1">
            Every great journey has a story. Mine is about passion, perseverance, and the relentless pursuit of excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {journey.map((step, index) => (
            <div
              key={index}
              className={`liquid-glass p-8 card-hover animate-slide-up stagger-${index + 1}`}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-c-600 to-c-700 flex items-center justify-center mb-6 text-accent-2">
                {step.icon}
              </div>
              <h3 className="text-2xl mb-4">{step.title}</h3>
              <p className="text-accent-2/75 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
