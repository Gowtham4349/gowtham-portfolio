import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Award } from 'lucide-react';

const certs = [
  {
    id: "01",
    title: "Tata - GenAI Powered Data Analytics Job Simulation",
    status: "Completed",
    description: "Learned practical data analytics concepts using GenAI-powered workflows, business datasets, analytical thinking, and insight generation."
  },
  {
    id: "02",
    title: "GenAI Powered Data Analytics Job Simulation",
    status: "Completed",
    description: "Practiced data analytics tasks, business problem solving, and data-driven decision making using AI-powered tools and analytical workflows."
  }
];

export default function Certifications() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % certs.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + certs.length) % certs.length);

  return (
    <section id="Certifications" className="py-16 relative overflow-hidden bg-[#151316]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Certifications
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Continuously learning and validating my skills
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto h-[400px] flex items-center justify-center">
          <button 
            onClick={prev}
            className="absolute left-0 md:-left-8 z-20 p-2 rounded-full bg-gray-900 border border-gray-700 text-white hover:text-accent hover:border-accent transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="w-full h-full relative flex items-center justify-center perspective-1000">
            <AnimatePresence mode="popLayout">
              {certs.map((cert, index) => {
                const isActive = index === currentIndex;
                const isPrev = index === (currentIndex - 1 + certs.length) % certs.length;
                const isNext = index === (currentIndex + 1) % certs.length;
                
                if (!isActive && !isPrev && !isNext && certs.length > 3) return null;

                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, scale: 0.8, x: isActive ? 0 : (isNext ? 100 : -100) }}
                    animate={{ 
                      opacity: isActive ? 1 : 0.3, 
                      scale: isActive ? 1 : 0.85,
                      x: isActive ? 0 : (isNext ? '25%' : '-25%'),
                      zIndex: isActive ? 10 : 0
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`absolute left-0 right-0 mx-auto w-full max-w-md bg-[#111113] rounded-2xl p-8 border ${isActive ? 'border-accent shadow-[0_0_30px_rgba(255,223,0,0.15)]' : 'border-gray-800'}`}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-accent">
                        <Award className="w-6 h-6" />
                      </div>
                      <div className="text-3xl font-black text-gray-700">{cert.id} <span className="text-xl text-gray-800">/ 0{certs.length}</span></div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{cert.title}</h3>
                    <div className="inline-block px-3 py-1 bg-green-900/30 border border-green-800 rounded text-sm text-green-400 mb-4">
                      {cert.status}
                    </div>
                    <p className="text-gray-400 text-sm line-clamp-3">
                      {cert.description}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <button 
            onClick={next}
            className="absolute right-0 md:-right-8 z-20 p-2 rounded-full bg-gray-900 border border-gray-700 text-white hover:text-accent hover:border-accent transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex justify-center mt-8 space-x-2">
          {certs.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-accent w-6' : 'bg-gray-700'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
