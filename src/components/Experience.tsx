import {
  Briefcase,
  Calendar,
  Github,
  ExternalLink,
  Award,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useAnimations';

const assetUrl = (assetPath: string) => `${import.meta.env.BASE_URL}${assetPath}`;

const internships = [
  {
    company: 'Google AI & Machine Learning',
    role: 'Virtual Internship',
    period: 'Jan 2025 - Mar 2025',
    highlights: [
      'Machine learning workflows',
      'Data processing',
      'AI development practices',
      'Analytical problem solving',
    ],
    certificateUrl: assetUrl('certificates/google-ai-machine-learning.pdf'),
    gradient: 'from-blue-500 to-cyan-400',
  },

  {
    company: 'APSSDC',
    role: 'Data Analytics Internship',
    period: 'May 2025 - Jul 2025',
    highlights: [
      'Python analytics',
      'SQL analysis',
      'Dashboard development',
      'Reporting and visualization',
    ],
    githubUrl: 'https://github.com/UmaSupraja/Interactive-Cybercrime-Dashboard',
    liveUrl: 'https://interactive-cybercrime-dashboard-jymx7jvqsmue3chggg7x3x.streamlit.app/',
    certificateUrl: assetUrl('certificates/apssdc.pdf'),
    gradient: 'from-accent-cyan to-accent-blue',
  },

  {
    company: 'Infosys Springboard',
    role: 'AI/ML Internship',
    period: 'Sep 2025 - Nov 2025',
    highlights: [
      'Machine learning models',
      'Python development',
      'Agile learning',
      'Software engineering practices',
    ],
    githubUrl: 'https://github.com/UmaSupraja/Credit-Path-AI',
    liveUrl: 'https://umasupraja.github.io/Credit-Path-AI/',
    certificateUrl: assetUrl('certificates/infosys-springboard.pdf'),
    gradient: 'from-accent-purple to-blue-500',
  },
];
export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/50 to-transparent" />
      <div className="section-container relative">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-center mb-16">
            <p className="text-accent-cyan font-medium mb-2 text-sm tracking-wider uppercase">Experience</p>
            <h2 className="section-title">Internship Journey</h2>
            <p className="section-subtitle mx-auto">
              Professional growth through hands-on industry experience
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/50 via-accent-purple/50 to-transparent" />

            <div className="space-y-8">
              {internships.map((intern, i) => (
                <div
                  key={intern.company}
                  className="relative pl-16 sm:pl-20"
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className={`absolute left-4 sm:left-6 top-6 w-4 h-4 rounded-full bg-gradient-to-br ${intern.gradient} border-2 border-navy-900 z-10`} />
                  <div className="glass p-6 card-hover">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Briefcase className="w-4 h-4 text-accent-cyan" />
                          <h3 className="font-bold text-white">{intern.company}</h3>
                        </div>
                        <p className="text-accent-cyan text-sm font-medium">{intern.role}</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                        {intern.period}
                      </div>
                    </div>
                   <>
                  <div className="flex flex-wrap gap-2">
                      {intern.highlights.map((h) => (
                        <span key={h} className="badge">
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 mt-5">
                      {intern.githubUrl && (
                        <a
                          href={intern.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary !text-xs !px-4 !py-2"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub Repository
                        </a>
                      )}

                      {intern.liveUrl && (
                        <a
                          href={intern.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary !text-xs !px-4 !py-2"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Launch Project
                        </a>
                      )}

                      {intern.certificateUrl && (
                        <a
                          href={intern.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary !text-xs !px-4 !py-2"
                        >
                          <Award className="w-3.5 h-3.5" />
                          View Certificate
                        </a>
                      )}
                    </div>
                  </>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
