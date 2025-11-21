import { Code2, Database, Layers, Palette, Rocket, Zap } from 'lucide-react';

export default function Skills() {
  const skills = [
    {
      icon: <Code2 className="w-8 h-8" />,
      category: 'Frontend Development',
      items: ['React', 'TypeScript', 'Next.js', 'Vue', 'Tailwind CSS', 'Three.js']
    },
    {
      icon: <Database className="w-8 h-8" />,
      category: 'Backend & Database',
      items: ['Node.js', 'Python', 'PostgreSQL', 'Supabase', 'REST APIs', 'GraphQL']
    },
    {
      icon: <Palette className="w-8 h-8" />,
      category: 'Design & UX',
      items: ['Figma', 'Adobe XD', 'UI/UX Design', 'Prototyping', 'Design Systems', 'Accessibility']
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      category: 'DevOps & Tools',
      items: ['Git', 'Docker', 'CI/CD', 'AWS', 'Vercel', 'Performance Optimization']
    },
    {
      icon: <Zap className="w-8 h-8" />,
      category: 'Specializations',
      items: ['WebGL', 'Animations', 'Real-time Apps', 'Serverless', 'AI Integration', 'PWAs']
    },
    {
      icon: <Layers className="w-8 h-8" />,
      category: 'Architecture',
      items: ['Microservices', 'System Design', 'Scalability', 'Security', 'Testing', 'Documentation']
    }
  ];

  return (
    <section id="skills" className="section relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="animate-fade-in mb-6">Skills & Expertise</h2>
          <p className="text-xl text-accent-2/80 animate-fade-in stagger-1">
            A comprehensive toolkit built over years of hands-on experience across the full stack
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`glass-panel p-6 card-hover animate-scale-in stagger-${(index % 3) + 1}`}
            >
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-c-600 to-c-700 flex items-center justify-center mb-4 text-accent-2">
                {skill.icon}
              </div>
              <h3 className="text-xl mb-4">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-sm bg-c-700/50 border border-glass-border text-accent-2/80 hover:border-accent-1 hover:text-accent-1 transition-all"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
