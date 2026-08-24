import { User, Target, Lightbulb, BookOpen } from 'lucide-react';
import { useScrollAnimation, useCountUp } from '../hooks/useAnimations';

const highlights = [
  { icon: Target, label: 'Data-Driven', desc: 'Building solutions with measurable impact' },
  { icon: Lightbulb, label: 'Innovative', desc: 'Creative problem-solving approach' },
  { icon: BookOpen, label: 'Continuous Learner', desc: 'Always expanding skill set' },
  { icon: User, label: 'Team Player', desc: 'Collaborative and adaptable' },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-center mb-16">
            <p className="text-accent-cyan font-medium mb-2 text-sm tracking-wider uppercase">About Me</p>
            <h2 className="section-title">Who I Am</h2>
            <p className="section-subtitle mx-auto">
              A passionate technologist bridging the gap between data and impact
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="glass p-8 card-hover">
                <p className="text-gray-300 leading-relaxed mb-6">
                  Motivated Engineering graduate with experience in Python, SQL, Machine Learning, Data
                  Analytics, Dashboard Development, and Application Development. Strong foundation in
                  Object-Oriented Programming, Database Management Systems, Operating Systems, Software
                  Engineering, and Computer Networks.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Passionate about continuous learning, innovation, and solving real-world business problems
                  through technology. I thrive in environments where data meets creativity, and I am always
                  looking for opportunities to apply my analytical skills to drive meaningful outcomes.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <div
                  key={item.label}
                  className="glass p-5 card-hover text-center"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-5 h-5 text-accent-cyan" />
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-1">{item.label}</h3>
                  <p className="text-gray-500 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <StatsRow visible={isVisible} />
        </div>
      </div>
    </section>
  );
}

function StatsRow({ visible }: { visible: boolean }) {
  const stats = [
    { value: 3, suffix: '+', label: 'Internships' },
    { value: 2, suffix: '+', label: 'Projects' },
    { value: 4, suffix: '+', label: 'Certifications' },
    { value: 10, suffix: '+', label: 'Technologies' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
      {stats.map((stat) => {
        const count = useCountUp(stat.value, 2000, visible);
        return (
          <div key={stat.label} className="glass-strong p-5 text-center card-hover">
            <div className="text-2xl sm:text-3xl font-bold gradient-text">
              {count}{stat.suffix}
            </div>
            <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}
