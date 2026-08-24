import { BarChart3, Brain, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useAnimations';

const achievements = [
  {
    icon: BarChart3,
    title: 'Developed Interactive Cybercrime Dashboard',
    description: 'Built a comprehensive analytics dashboard for visualizing and analyzing cybercrime trends with actionable insights.',
    gradient: 'from-accent-cyan to-accent-blue',
  },
  {
    icon: Brain,
    title: 'Presented AI-based Sleep Analysis Research',
    description: 'Presented research on a three-stage neural network architecture for sleep stage classification and disorder identification.',
    gradient: 'from-accent-purple to-pink-500',
  },
  {
    icon: Award,
    title: 'Completed Internships in AI, ML, and Data Analytics',
    description: 'Successfully completed industry internships at Google, APSSDC, and Infosys Springboard, gaining hands-on experience in AI/ML and data analytics.',
    gradient: 'from-blue-500 to-cyan-400',
  },
];

export default function Achievements() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/50 to-transparent" />
      <div className="section-container relative">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-center mb-16">
            <p className="text-accent-cyan font-medium mb-2 text-sm tracking-wider uppercase">Achievements</p>
            <h2 className="section-title">Key Highlights</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((ach, i) => (
              <div
                key={ach.title}
                className="glass p-6 card-hover text-center group"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${ach.gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <ach.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{ach.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{ach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
