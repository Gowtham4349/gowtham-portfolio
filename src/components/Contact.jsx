import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';

// Custom SVG icons to replace removed Lucide brand icons
const Github = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Twitter = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Contact() {
  const socials = [
    { icon: <Github className="w-6 h-6" />, href: "https://github.com/Gowtham4349" },
    { icon: <Linkedin className="w-6 h-6" />, href: "http://www.linkedin.com/in/katta-gowtham-9473852a3" },
    { icon: <Mail className="w-6 h-6" />, href: "mailto:kattagowtham5@gmail.com" },
    { icon: <Twitter className="w-6 h-6" />, href: "#" }
  ];

  return (
    <footer id="Contact" className="bg-[#151316] pt-24 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Contact CTA */}
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter"
          >
            let's <span className="text-accent glow-text">connect</span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex justify-center space-x-6"
          >
            {socials.map((social, index) => (
              <a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-[#111113] border border-gray-700 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent hover:shadow-[0_0_20px_rgba(255,223,0,0.2)] transition-all duration-300 hover:-translate-y-1"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-t border-gray-800 pt-16">
          
          {/* Left */}
          <div>
            <div className="text-2xl font-bold text-white mb-2 glow-text">Gowtham</div>
            <p className="text-gray-400 mb-6">
              Data Analyst Aspirant | B.Tech CSE-AI
            </p>
            <div className="flex space-x-4">
              {socials.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className="text-gray-500 hover:text-accent transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Middle */}
          <div>
            <h4 className="text-white font-bold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {['About', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link}`} className="text-gray-400 hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right */}
          <div>
            <h4 className="text-white font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:kattagowtham5@gmail.com" className="flex items-center text-gray-400 hover:text-accent transition-colors">
                  <Mail className="w-5 h-5 mr-3" />
                  kattagowtham5@gmail.com
                </a>
              </li>
              <li className="flex items-center text-gray-400">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Tuni, Andhra Pradesh, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center pt-8 border-t border-gray-800 text-gray-500 text-sm">
          <p>© 2025 Katta Gowtham. All rights reserved.</p>
          <p className="mt-2">Built with data & passion.</p>
        </div>
      </div>
    </footer>
  );
}
