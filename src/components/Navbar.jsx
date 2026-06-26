import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'About', href: '#About' },
  { name: 'Education', href: '#Education' },
  { name: 'Certifications', href: '#Certifications' },
  { name: 'Projects', href: '#Projects' },
  { name: 'Skills', href: '#Skills' },
  { name: 'Services', href: '#Services' },
  { name: 'Contact', href: '#Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('About');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Simple scroll spy
      let currentActive = active;
      navLinks.forEach(link => {
        const section = document.querySelector(link.href);
        if (section) {
          const sectionTop = section.offsetTop;
          if (window.scrollY >= sectionTop - 120) {
            currentActive = link.name;
          }
        }
      });
      setActive(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [active]);

  const handleNavClick = (e, linkName, href) => {
    e.preventDefault();
    setActive(linkName);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80; // approximate navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#111113]/90 backdrop-blur-md shadow-lg border-b border-gray-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-white tracking-wider glow-text">Gowtham</a>
        
        <nav className="hidden md:flex space-x-1 bg-[#151316] p-1 rounded-full border border-gray-800">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.name, link.href)}
              className="relative px-4 py-2 text-sm font-medium transition-colors rounded-full"
            >
              {active === link.name ? (
                <>
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-[#ffdf00] rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                  <span className="relative text-black font-semibold">{link.name}</span>
                </>
              ) : (
                <span className="relative text-gray-400 hover:text-white transition-colors">{link.name}</span>
              )}
            </a>
          ))}
        </nav>
        
        {/* Mobile menu button could go here */}
        <div className="md:hidden text-[#ffdf00]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </div>
      </div>
    </header>
  );
}
