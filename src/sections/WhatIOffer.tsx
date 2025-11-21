import { Globe, Smartphone, Sparkles, LineChart, Shield, Cog } from 'lucide-react';

export default function WhatIOffer() {
  const services = [
    {
      icon: <Globe className="w-10 h-10" />,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies, optimized for performance, SEO, and user experience.',
      features: ['Responsive Design', 'Performance Optimization', 'SEO-Friendly', 'Cross-browser Compatible']
    },
    {
      icon: <Smartphone className="w-10 h-10" />,
      title: 'Mobile-First Design',
      description: 'Beautiful, intuitive interfaces that work flawlessly across all devices, from smartphones to large displays.',
      features: ['Adaptive Layouts', 'Touch Optimization', 'Progressive Enhancement', 'Offline Support']
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'UI/UX Design',
      description: 'User-centered design that combines aesthetics with functionality, creating experiences that users love.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems']
    },
    {
      icon: <LineChart className="w-10 h-10" />,
      title: 'Full-Stack Solutions',
      description: 'End-to-end development from database design to frontend interfaces, with everything in between.',
      features: ['API Development', 'Database Design', 'Authentication', 'Real-time Features']
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Security & Performance',
      description: 'Rock-solid security practices and performance optimization to ensure your application is fast and secure.',
      features: ['Security Audits', 'Performance Tuning', 'Load Testing', 'Best Practices']
    },
    {
      icon: <Cog className="w-10 h-10" />,
      title: 'Consulting & Support',
      description: 'Expert guidance on technology choices, architecture decisions, and ongoing maintenance and support.',
      features: ['Technical Consulting', 'Code Reviews', 'Training', 'Ongoing Support']
    }
  ];

  return (
    <section id="what-i-offer" className="section bg-gradient-to-b from-c-800 to-c-900">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="animate-fade-in mb-6">What I Offer</h2>
          <p className="text-xl text-accent-2/80 animate-fade-in stagger-1">
            Comprehensive solutions tailored to your needs, from concept to deployment and beyond
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`liquid-glass p-8 card-hover animate-slide-up stagger-${(index % 3) + 1}`}
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-c-600 to-c-700 flex items-center justify-center mb-6 text-accent-2">
                {service.icon}
              </div>
              <h3 className="text-2xl mb-4">{service.title}</h3>
              <p className="text-accent-2/75 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-accent-2/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-1 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
