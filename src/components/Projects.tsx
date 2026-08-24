import { ExternalLink, Github, BarChart3, Brain, Trophy } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useAnimations';

const projects = [
  {
    icon: BarChart3,
    title: 'Interactive Cybercrime Dashboard',
    tech: ['Python', 'Streamlit', 'SQL', 'Power BI'],
    description:
      'Developed an interactive cybercrime analytics dashboard for visualizing crime trends, performing data preprocessing, generating actionable insights, and supporting data-driven decision making.',
    features: [
      'Interactive dashboards',
      'Data cleaning and preprocessing',
      'Trend analysis',
      'Visual reporting',
      'Insight generation',
    ],
    githubUrl:
      'https://github.com/UmaSupraja/Interactive-Cybercrime-Dashboard',
    liveUrl:
      'https://interactive-cybercrime-dashboard-jymx7jvqsmue3chggg7x3x.streamlit.app/',
    gradient: 'from-accent-cyan to-accent-blue',
    glow: 'group-hover:shadow-accent-cyan/20',
  },

  {
    icon: Brain,
    title: 'Three-Stage Neural Network for Sleep Analysis',
    tech: ['TensorFlow', 'React.js', 'Python'],
    description:
      'Developed a machine learning-based sleep analysis system capable of classifying sleep stages and identifying sleep disorders through a hierarchical neural network framework.',
    features: [
      'Sleep stage prediction',
      'Disorder classification',
      'TensorFlow integration',
      'React dashboard',
      'Personalized recommendations',
    ],
    githubUrl:
      'https://github.com/UmaSupraja/Three-Stage-Neural-Network-Architecture-for-Sleep-Analysis-',
    liveUrl:
      'https://three-stage-neural-network-architecture-for-sleep-ewypo63ci.vercel.app/',
    gradient: 'from-accent-purple to-pink-500',
    glow: 'group-hover:shadow-accent-purple/20',
  },

  {
    icon: Trophy,
    title: 'AI-Powered Sports Quiz Generation Agent',
    tech: ['Python', 'Streamlit', 'Google Gemini', 'ChromaDB', 'RAG'],
    description:
      'An intelligent sports quiz application that combines historical sports facts with live news to generate dynamic, AI-powered multiple-choice quizzes.',
    features: [
      'Multi-sport quizzes with difficulty levels',
      'Retrieval-Augmented Generation (RAG)',
      'Live sports news via DuckDuckGo Search',
      'Performance dashboard and quiz history',
      'Question explanations and retrieved context',
    ],
    githubUrl:
      'https://github.com/UmaSupraja/AI-Powered-Sports-Quiz-Generation-Agent',
    liveUrl:
      'https://umasupraja-ai-powered-sports-quiz-generation-agent-app-qg3mia.streamlit.app/',
    gradient: 'from-amber-400 to-orange-500',
    glow: 'group-hover:shadow-amber-400/20',
  },
];
export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="text-center mb-16">
            <p className="text-accent-cyan font-medium mb-2 text-sm tracking-wider uppercase">Projects</p>
            <h2 className="section-title">Featured Work</h2>
            <p className="section-subtitle mx-auto">
              Real-world solutions built with data and code
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`group glass p-6 sm:p-8 card-hover hover:shadow-2xl ${project.glow} ${
                  index === projects.length - 1 && projects.length % 2 === 1
                    ? 'lg:col-span-2 lg:w-[calc(50%-1rem)] lg:justify-self-center'
                    : ''
                }`}
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shrink-0`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span key={t} className="badge !text-[11px] !py-0.5 !px-2">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Key Features</p>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((f) => (
                      <span
                        key={f}
                        className="text-xs text-gray-300 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-2 border-t border-white/5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !text-xs !px-4 !py-2"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub Repository
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !text-xs !px-4 !py-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Launch Project
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
