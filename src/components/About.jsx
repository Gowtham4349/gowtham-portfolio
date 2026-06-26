import { motion } from 'framer-motion';

const skills = [
  "Python", "SQL", "Excel", "Data Analysis", 
  "Database Management", "Problem Solving", 
  "Critical Thinking", "Analytical Skills"
];

export default function About() {
  return (
    <section id="About" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dot-grid pt-20">
      {/* Glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ffdf00] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500 rounded-full mix-blend-screen filter blur-[128px] opacity-10 animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left Column (Text) */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter lowercase glow-text"
            >
              Gowtham
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              I’m a detail-oriented Data Analyst aspirant and B.Tech CSE-AI student at KIET. 
              I specialize in data cleaning, SQL, Excel reporting, and business intelligence — 
              transforming data into clear, useful insights.
            </motion.p>
            
            {/* Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3 mt-12"
            >
              {skills.map((skill, index) => (
                <span 
                  key={skill} 
                  className="px-4 py-2 rounded-full border border-gray-700 bg-surface/50 text-gray-300 text-sm font-medium shadow-sm hover:border-accent hover:text-accent transition-colors"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column (Profile) */}
          <div className="lg:w-1/2 flex flex-col items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="w-[280px] h-[280px] md:w-[320px] md:h-[320px] lg:w-[360px] lg:h-[360px] rounded-full border-4 border-accent bg-gray-900 shadow-[0_0_40px_rgba(255,223,0,0.3)] overflow-hidden mb-6">
                <img src="/profile.jpg" alt="Katta Gowtham" className="w-full h-full object-cover" />
              </div>
              
              <div className="text-center space-y-1">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">Gowtham</h3>
                <p className="text-lg md:text-xl text-[#ffdf00] font-medium mb-2">Data Analyst Aspirant</p>
                <p className="text-gray-400 text-sm md:text-base">SQL • Python • Excel</p>
                <p className="text-gray-400 text-sm md:text-base">B.Tech CSE (AI) @ KIET College</p>
                <p className="text-gray-500 text-sm mt-1">Tuni, Andhra Pradesh, India</p>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
