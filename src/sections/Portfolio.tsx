import { useState, useEffect } from 'react';
import { ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioService, type PortfolioItem } from '../lib/supabase';

export default function Portfolio() {
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await portfolioService.getAll();
      setProjects(data);
    } catch (error) {
      console.error('Error loading projects:', error);
      setProjects(mockProjects);
    } finally {
      setLoading(false);
    }
  };

  const mockProjects: PortfolioItem[] = [
    {
      id: '1',
      slug: 'immersive-saas',
      title: 'Immersive SaaS Platform',
      description: 'A next-generation SaaS platform with real-time collaboration, AI-powered insights, and stunning 3D visualizations.',
      type: 'web',
      hero_image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
      gallery: [],
      date: new Date().toISOString(),
      stack: ['React', 'Node.js', 'PostgreSQL', 'Three.js', 'WebSocket'],
      client: 'TechCorp Inc',
      live_url: '#',
      metrics: { users: '10K+', performance: '98%', satisfaction: '4.9/5' },
      featured: true,
      order_index: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '2',
      slug: 'ecommerce-revolution',
      title: 'E-Commerce Revolution',
      description: 'A high-performance e-commerce platform with AI recommendations, AR product previews, and seamless checkout.',
      type: 'web',
      hero_image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg',
      gallery: [],
      date: new Date().toISOString(),
      stack: ['Next.js', 'Stripe', 'Supabase', 'Tailwind', 'AR.js'],
      client: 'Retail Giant',
      live_url: '#',
      metrics: { conversion: '+45%', revenue: '+120%', speed: '1.2s' },
      featured: true,
      order_index: 2,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '3',
      slug: 'mobile-health',
      title: 'Mobile Health App',
      description: 'A comprehensive health tracking app with real-time monitoring, personalized insights, and telemedicine integration.',
      type: 'mobile',
      hero_image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
      gallery: [],
      date: new Date().toISOString(),
      stack: ['React Native', 'Firebase', 'TensorFlow', 'HealthKit'],
      client: 'HealthTech Startup',
      live_url: '#',
      metrics: { users: '50K+', rating: '4.8/5', retention: '85%' },
      featured: true,
      order_index: 3,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '4',
      slug: 'fintech-dashboard',
      title: 'FinTech Analytics Dashboard',
      description: 'Real-time financial analytics dashboard with advanced charting, predictive insights, and multi-currency support.',
      type: 'web',
      hero_image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg',
      gallery: [],
      date: new Date().toISOString(),
      stack: ['Vue.js', 'D3.js', 'Python', 'FastAPI', 'Redis'],
      client: 'Financial Services',
      live_url: '#',
      metrics: { accuracy: '99.9%', speed: '< 100ms', data: '10M+ points' },
      featured: false,
      order_index: 4,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ];

  const types = ['all', 'web', 'mobile', 'design'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.type === filter);

  return (
    <section id="portfolio" className="section bg-gradient-to-b from-c-900 to-c-800">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="animate-fade-in mb-6">Featured Work</h2>
          <p className="text-xl text-accent-2/80 animate-fade-in stagger-1">
            A showcase of projects that pushed boundaries and delivered exceptional results
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-full transition-all ${
                filter === type
                  ? 'btn-primary'
                  : 'glass-panel hover:border-accent-1'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-accent-1 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`liquid-glass overflow-hidden card-hover cursor-pointer animate-scale-in stagger-${(index % 2) + 1}`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={project.hero_image || 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg'}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-c-900 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs bg-accent-1/20 text-accent-1 border border-accent-1/30">
                      {project.type}
                    </span>
                    {project.featured && (
                      <span className="px-3 py-1 rounded-full text-xs bg-accent-2/20 text-accent-2 border border-accent-2/30">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl mb-3">{project.title}</h3>
                  <p className="text-accent-2/75 mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-xs text-accent-2/60">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[900] flex items-center justify-center p-4 bg-c-900/95 backdrop-blur-xl animate-fade-in">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto liquid-glass p-8 animate-scale-in">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl text-gradient">{selectedProject.title}</h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-c-700 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <img
              src={selectedProject.hero_image || 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg'}
              alt={selectedProject.title}
              className="w-full aspect-video object-cover rounded-lg mb-6"
            />

            <p className="text-lg text-accent-2/85 mb-6 leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {Object.entries(selectedProject.metrics).map(([key, value]) => (
                <div key={key} className="glass-panel p-4 text-center">
                  <div className="text-2xl font-bold text-accent-1 mb-1">{value}</div>
                  <div className="text-sm text-accent-2/60 capitalize">{key}</div>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="text-xl mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full glass-panel text-accent-2 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.live_url && (
              <button
                onClick={() => window.open(selectedProject.live_url!, '_blank')}
                className="btn-primary w-full"
              >
                <ExternalLink className="w-5 h-5" />
                View Live Project
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
