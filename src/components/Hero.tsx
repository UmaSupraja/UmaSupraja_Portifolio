import { useEffect, useState } from 'react';
import { Download, FolderOpen, Mail, ChevronDown, Sparkles } from 'lucide-react';

const roles = ['Python Developer', 'Software Engineer', 'ML Enthusiast'];
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: number;

    if (!isDeleting && displayText === currentRole) {
      timeout = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = window.setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentRole.slice(0, displayText.length - 1)
              : currentRole.slice(0, displayText.length + 1)
          );
        },
        isDeleting ? 40 : 80
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-purple/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[150px]" />

      <div className="section-container relative z-10 py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 badge mb-6 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Open to opportunities</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 animate-slide-up">
            <span className="text-white">UMA SUPRAJA</span>
            <br />
            <span className="gradient-text">PUTREVU</span>
          </h1>

          <div className="h-12 sm:h-14 flex items-center justify-center mb-6 animate-slide-up animate-delay-100">
            <span className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-400">
              {displayText}
              <span className="inline-block w-[3px] h-[1.1em] bg-accent-cyan ml-1 animate-pulse align-middle" />
            </span>
          </div>

          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-4 animate-slide-up animate-delay-200 text-balance">
            Transforming Data into Insights and Ideas into Solutions
          </p>

          <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto mb-8 animate-slide-up animate-delay-300">
            Motivated Computer Science graduate with hands-on experience in Python, SQL, Data Analytics,
            Machine Learning, Dashboard Development, and Software Engineering. Passionate about building
            intelligent applications and data-driven solutions that create measurable business impact.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animate-delay-400">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <a href="#projects" className="btn-secondary">
              <FolderOpen className="w-4 h-4" />
              View Projects
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-accent-cyan transition-colors animate-float"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
