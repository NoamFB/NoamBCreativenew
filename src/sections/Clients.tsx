import { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import { clientService, type Client } from '../lib/supabase';

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const data = await clientService.getAll();
      setClients(data);
    } catch (error) {
      console.error('Error loading clients:', error);
      setClients(mockClients);
    }
  };

  const mockClients: Client[] = [
    {
      id: '1',
      name: 'TechCorp Inc',
      logo_url: null,
      website: 'https://example.com',
      testimonial: 'Working with this developer was an absolute game-changer. They delivered a product that exceeded our expectations in every way - performance, design, and user experience.',
      case_study_slug: null,
      order_index: 1,
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Retail Giant',
      logo_url: null,
      website: 'https://example.com',
      testimonial: 'The e-commerce platform they built for us increased our conversions by 45% in the first quarter. Their attention to detail and commitment to excellence is unmatched.',
      case_study_slug: null,
      order_index: 2,
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      name: 'HealthTech Startup',
      logo_url: null,
      website: 'https://example.com',
      testimonial: 'Not only did they build an incredible app, but they became a true partner in our journey. Their insights and expertise were invaluable to our success.',
      case_study_slug: null,
      order_index: 3,
      created_at: new Date().toISOString()
    }
  ];

  const clientsWithTestimonials = clients.filter(c => c.testimonial);

  useEffect(() => {
    if (clientsWithTestimonials.length > 0) {
      const interval = setInterval(() => {
        setActiveTestimonial((prev) => (prev + 1) % clientsWithTestimonials.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [clientsWithTestimonials.length]);

  return (
    <section id="clients" className="section relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="animate-fade-in mb-6">Trusted by Amazing Clients</h2>
          <p className="text-xl text-accent-2/80 animate-fade-in stagger-1">
            Building long-term partnerships with forward-thinking companies
          </p>
        </div>

        {clientsWithTestimonials.length > 0 && (
          <div className="max-w-4xl mx-auto mb-16">
            <div className="liquid-glass p-12 relative animate-fade-in">
              <Quote className="w-16 h-16 text-accent-1/30 absolute top-8 left-8" />
              <div className="relative z-10">
                <p className="text-2xl text-accent-2/90 mb-6 leading-relaxed italic">
                  "{clientsWithTestimonials[activeTestimonial].testimonial}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-accent-1 text-lg">
                      {clientsWithTestimonials[activeTestimonial].name}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {clientsWithTestimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveTestimonial(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === activeTestimonial
                            ? 'bg-accent-1 w-8'
                            : 'bg-accent-1/30 hover:bg-accent-1/50'
                        }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {(clients.length > 0 ? clients : mockClients).map((client, index) => (
            <div
              key={client.id}
              className={`glass-panel p-6 flex items-center justify-center aspect-square card-hover animate-scale-in stagger-${(index % 4) + 1}`}
            >
              {client.logo_url ? (
                <img
                  src={client.logo_url}
                  alt={client.name}
                  className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity"
                />
              ) : (
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient mb-2">
                    {client.name.charAt(0)}
                  </div>
                  <div className="text-sm text-accent-2/60">{client.name}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
