import { useState } from 'react';
import { GraduationCap, Calendar, Award, ChevronDown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useAnimations';

const assetUrl = (assetPath: string) => `${import.meta.env.BASE_URL}${assetPath}`;

type Certification = {
  title: string;
  certificateUrl: string;
  logoUrl?: string;
  logoAlt?: string;
  Icon?: typeof Award;
};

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

const certifications: Certification[] = [
  {
    title: 'IC-PINAKA 2026 International Conference on Neural Algorithms',
    Icon: Award,
    certificateUrl: assetUrl('certificates/ic-pinaka.pdf'),
  },
  {
    title: 'Web Design & Development - GUVI by APSSDC',
    logoUrl: assetUrl('logos/guvi.png'),
    logoAlt: 'GUVI',
    certificateUrl: assetUrl('certificates/guvi.pdf'),
  },
];

const nxtwaveCertifications = [
  {
    title: 'Introduction to Databases',
    certificateUrl: assetUrl('certificates/introduction-to-databases.pdf'),
  },
  {
    title: 'Static Website',
    certificateUrl: assetUrl('certificates/nxtwave-static-website.pdf'),
  },
  {
    title: 'Responsive Website',
    certificateUrl: assetUrl('certificates/nxtwave-responsive-website.pdf'),
  },
];

export default function Education() {
  const { ref, isVisible } = useScrollAnimation();
  const [nxtwaveOpen, setNxtwaveOpen] = useState(false);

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
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple/20 to-pink-500/20 flex items-center justify-center shrink-0 p-2">
                      {cert.logoUrl ? (
                        <img src={cert.logoUrl} alt={cert.logoAlt} className="h-full w-full object-contain" />
                      ) : cert.Icon ? (
                        <cert.Icon className="h-5 w-5 text-accent-cyan" aria-hidden="true" />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-gray-300 text-sm">{cert.title}</p>
                      {cert.certificateUrl && (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex text-xs font-medium text-accent-cyan hover:text-white transition-colors"
                        >
                          View Certificate
                        </a>
                      )}
                    </div>
                  </div>
                ))}

              </div>
            </div>

            <div className="glass overflow-hidden lg:col-span-2">
              <button
                type="button"
                onClick={() => setNxtwaveOpen((open) => !open)}
                aria-expanded={nxtwaveOpen}
                aria-controls="nxtwave-certifications"
                className="flex w-full items-center justify-center gap-3 p-5 text-center transition-colors hover:bg-white/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-purple/20 to-pink-500/20 text-lg">
                  <img src={assetUrl('logos/nxtwave.svg')} alt="Nxtwave" className="h-5 w-8 object-contain" />
                </span>
                <span className="text-sm font-semibold text-gray-200">Nxtwave Certifications</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-accent-cyan transition-transform duration-300 ${nxtwaveOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {nxtwaveOpen && (
                <div id="nxtwave-certifications" className="border-t border-white/10 px-5 pb-6">
                  <div className="mx-auto h-10 w-px bg-gradient-to-b from-accent-cyan to-accent-purple" />
                  <div className="flex flex-wrap justify-center gap-3">
                    {nxtwaveCertifications.map((cert) => (
                      <a
                        key={cert.title}
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-40 rounded-xl border border-accent-cyan/20 bg-accent-cyan/5 px-5 py-3 text-center text-sm font-medium text-gray-200 transition-all hover:-translate-y-0.5 hover:border-accent-cyan hover:bg-accent-cyan/10 hover:text-white"
                      >
                        {cert.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
