import { Mail, Phone, Linkedin, Github, MapPin, Download } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useAnimations';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9398074876',
    href: 'tel:+919398074876',
  },
 {
  icon: Mail,
  label: 'Email',
  value: 'suprajaputrevu@gmail.com',
  href: 'https://mail.google.com/mail/?view=cm&fs=1&to=suprajaputrevu@gmail.com&su=Opportunity%20Discussion',
},
  {
  icon: Phone,
  label: 'WhatsApp',
  value: 'Chat on WhatsApp',
  href: 'https://wa.me/919398074876?text=Hello%20Supraja,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.',
},
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'https://linkedin.com/in/suprajaputrevu',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/UmaSupraja',
    href: 'https://github.com/UmaSupraja',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'India',
    href: '#',
  },
];

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-16">
            <p className="text-accent-cyan font-medium mb-2 text-sm tracking-wider uppercase">
              Contact
            </p>

            <h2 className="section-title">Let's Connect</h2>

            <p className="section-subtitle mx-auto">
              Feel free to reach out through any of the platforms below
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="glass p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-8 text-center">
                Connect With Me
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      item.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="
                      flex items-center gap-4
                      p-4 rounded-2xl
                      bg-white/5
                      border border-white/10
                      hover:border-cyan-400/40
                      hover:bg-white/10
                      hover:scale-[1.03]
                      transition-all duration-300
                      group
                    "
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center group-hover:from-accent-cyan/30 group-hover:to-accent-purple/30 transition-all">
                      <item.icon className="w-5 h-5 text-accent-cyan" />
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wide">
                        {item.label}
                      </p>

                      <p className="text-gray-200 text-sm break-all">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8 w-full justify-center"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
