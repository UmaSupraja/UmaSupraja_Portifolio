import { Code2, Database, Cpu, Wrench } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useAnimations';

interface SkillItem {
  name: string;
  level: number;
}

interface SkillGroup {
  icon: typeof Code2;
  title: string;
  color: string;
  skills: SkillItem[];
}

const skillGroups: SkillGroup[] = [
  {
    icon: Code2,
    title: 'Programming & Development',
    color: 'from-accent-cyan to-accent-blue',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'FastAPI', level: 75 },
      { name: 'Streamlit', level: 80 },
      { name: 'React.js', level: 70 },
      { name: 'HTML/CSS', level: 85 },
      { name: 'REST APIs', level: 78 },
      { name: 'OOP', level: 82 },
    ],
  },
  {
    icon: Database,
    title: 'Databases & Analytics',
    color: 'from-accent-blue to-accent-purple',
    skills: [
      { name: 'SQL', level: 88 },
      { name: 'MySQL', level: 85 },
      { name: 'PostgreSQL', level: 72 },
      { name: 'Power BI', level: 78 },
      { name: 'Data Visualization', level: 82 },
    ],
  },
  {
    icon: Cpu,
    title: 'CS Fundamentals',
    color: 'from-accent-purple to-pink-500',
    skills: [
      { name: 'DBMS', level: 80 },
      { name: 'Operating Systems', level: 75 },
      { name: 'Software Engineering', level: 78 },
      { name: 'Computer Networks', level: 72 },
      { name: 'Linux Fundamentals', level: 70 },
      { name: 'Cloud Computing', level: 65 },
    ],
  },
  
];

// function SkillBar({ name, level, color, visible }: { name: string; level: number; color: string; visible: boolean }) {
//   return (
//     <div className="space-y-1.5">
//       <div className="flex justify-between text-sm">
//         <span className="text-gray-300 font-medium">{name}</span>
//         <span className="text-gray-500 font-mono text-xs">{level}%</span>
//       </div>
//       <div className="h-2 bg-white/5 rounded-full overflow-hidden">
//         <div
//           className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
//           style={{ width: visible ? `${level}%` : '0%' }}
//         />
//       </div>
//     </div>
//   );
// }

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/50 to-transparent" />
      <div className="section-container relative">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-center mb-16">
            <p className="text-accent-cyan font-medium mb-2 text-sm tracking-wider uppercase">Skills</p>
            <h2 className="section-title">Technical Expertise</h2>
            <p className="section-subtitle mx-auto">
              A comprehensive toolkit for building data-driven applications
            </p>
          </div>

         <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
  {skillGroups.map((group) => (
    <div
      key={group.title}
      className={`
        glass p-6
        transition-all duration-500
        hover:-translate-y-2
        hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]
        ${
          group.title === 'CS Fundamentals'
            ? 'md:col-span-2 md:max-w-xl md:mx-auto'
            : ''
        }
      `}
    >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                    <group.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-white">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                    {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                        className={`
                          px-4 py-2 rounded-xl
                        bg-white/5 border border-white/10
                        text-gray-300 font-medium text-sm
                        transition-all duration-300
                        hover:scale-105
                        hover:border-cyan-400/50
                        hover:bg-white/10
                        hover:text-white
                        cursor-default
                      `}
                    >
                      {skill.name}
                    </div>
                    ))}
                  </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
