import { GraduationCap, Calendar, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useAnimations';

const education = [
  {
    institution: 'Dadi Institute of Engineering & Technology',
    degree: 'B.Tech - Computer Science & Engineering (Data Science)',
    period: '2022 - 2026',
    grade: 'CGPA: 7.33',
    icon: GraduationCap,
  },
  {
    institution: 'Sophia Junior College',
    degree: 'Intermediate',
    period: '2020 - 2022',
    grade: 'Percentage: 52% ',
    icon: GraduationCap,
  },
  {
    institution: 'Indian Springs',
    degree: 'Secondary Education',
    period: '2020',
    grade: 'Marks: 579/600',
    icon: Award,
  },
];

const certifications = [
  {
    title: 'IC-PINAKA 2026 International Conference on Neural Algorithms',
    icon: '🎓',
  },
  {
    title: 'Web Design & Development - GUVI by APSSDC',
    icon: '🌐',
  },
  {
    title: 'Build Your Own Static Website - NxtWave',
    icon: '💻',
  },
  {
    title: 'Build Your Own Responsive Website - NxtWave',
    icon: '📱',
  },
];

export default function Education() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-center mb-16">
            <p className="text-accent-cyan font-medium mb-2 text-sm tracking-wider uppercase">Education</p>
            <h2 className="section-title">Academic Journey</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-accent-cyan" />
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="glass p-5 card-hover">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center shrink-0">
                        <edu.icon className="w-5 h-5 text-accent-cyan" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm">{edu.institution}</h4>
                        <p className="text-gray-400 text-sm">{edu.degree}</p>
                        <div className="flex items-center gap-4 mt-1.5">
                          {edu.period && (
                            <span className="text-gray-500 text-xs flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {edu.period}
                            </span>
                          )}
                          {edu.grade && (
                            <span className="text-accent-cyan text-xs font-medium">{edu.grade}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-accent-cyan" />
                Certifications
              </h3>
              <div className="grid gap-4">
                {certifications.map((cert, i) => (
                  <div key={i} className="glass p-4 card-hover flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple/20 to-pink-500/20 flex items-center justify-center shrink-0 text-lg">
                      {cert.icon}
                    </div>
                    <p className="text-gray-300 text-sm">{cert.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
