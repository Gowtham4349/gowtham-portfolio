import { motion } from 'framer-motion';
import { Database, CheckCircle2, Lock } from 'lucide-react';

export default function Projects() {
  const mainBullets = [
    "SQL query practice",
    "Python-based data analysis",
    "Excel reporting",
    "Data cleaning basics",
    "Database management practice",
    "Business insight generation",
    "Problem-solving tasks",
    "Analytical thinking exercises"
  ];

  return (
    <section id="Projects" className="py-24 relative bg-[#111113]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Projects
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Project Card - Blurred */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative bg-surface rounded-3xl overflow-hidden border border-gray-800 group"
          >
            {/* Fake Content Behind Blur */}
            <div className="opacity-20 pointer-events-none filter blur-sm">
              <div className="h-64 bg-gray-900 border-b border-gray-800"></div>
              <div className="p-8 space-y-4">
                <div className="w-1/3 h-6 bg-gray-700 rounded"></div>
                <div className="w-full h-4 bg-gray-700 rounded"></div>
                <div className="w-5/6 h-4 bg-gray-700 rounded"></div>
              </div>
            </div>
            
            {/* Blur Overlay */}
            <div className="absolute inset-0 backdrop-blur-md bg-black/40 flex items-center justify-center z-10 transition-transform duration-500 hover:rotate-1 hover:scale-[1.02]">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-gray-900/80 rounded-full flex items-center justify-center mx-auto mb-6 border border-gray-700 shadow-[0_0_15px_rgba(255,223,0,0.2)]">
                  <Lock className="w-8 h-8 text-accent" />
                </div>
                <div className="text-xs font-bold tracking-widest text-accent mb-2">PORTFOLIO UPDATE</div>
                <h3 className="text-3xl font-bold text-white mb-4">Data Analysis Practice Portfolio</h3>
                <p className="text-gray-400 max-w-sm mx-auto">
                  Projects will be added after completion.<br/><br/>Stay tuned for real-world data analytics case studies.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Second Project Card - Blurred */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative bg-surface rounded-3xl overflow-hidden border border-gray-800 group"
          >
            {/* Fake Content Behind Blur */}
            <div className="opacity-20 pointer-events-none filter blur-sm">
              <div className="h-64 bg-gray-900 border-b border-gray-800"></div>
              <div className="p-8 space-y-4">
                <div className="w-1/3 h-6 bg-gray-700 rounded"></div>
                <div className="w-full h-4 bg-gray-700 rounded"></div>
                <div className="w-5/6 h-4 bg-gray-700 rounded"></div>
              </div>
            </div>
            
            {/* Blur Overlay */}
            <div className="absolute inset-0 backdrop-blur-md bg-black/40 flex items-center justify-center z-10 transition-transform duration-500 hover:rotate-1 hover:scale-[1.02]">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-gray-900/80 rounded-full flex items-center justify-center mx-auto mb-6 border border-gray-700 shadow-[0_0_15px_rgba(255,223,0,0.2)]">
                  <Lock className="w-8 h-8 text-accent" />
                </div>
                <div className="text-xs font-bold tracking-widest text-accent mb-2">PORTFOLIO UPDATE</div>
                <h3 className="text-3xl font-bold text-white mb-4">Coming Soon</h3>
                <p className="text-gray-400 max-w-sm mx-auto">
                  Projects will be added after completion.<br/><br/>Stay tuned for real-world data analytics case studies.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
