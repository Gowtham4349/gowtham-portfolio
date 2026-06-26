import { motion } from 'framer-motion';

const skillsList = [
  "Python", "SQL", "Excel", "Data Analysis", 
  "Database Management", "Problem Solving", 
  "Critical Thinking", "Analytical Skills", 
  "Communication", "English", "Data Cleaning", 
  "Reporting", "Business Insights", "MySQL", 
  "Databases", "CSV", "JSON", "Jupyter", 
  "Git", "AI Tools", "Analytics", "Portfolio"
];

export default function Skills() {
  return (
    <section id="Skills" className="py-24 relative overflow-hidden bg-[#151316]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 relative z-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Technologies I Work With
          </motion.h2>
        </div>

        <div className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center">
          
          {/* Center Profile Placeholder */}
          <motion.div 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="relative z-20 w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-accent bg-gray-900 shadow-[0_0_50px_rgba(255,223,0,0.4)] flex items-center justify-center overflow-hidden"
          >
            <img src="/profile.jpg" alt="Katta Gowtham" className="w-full h-full object-cover" />
          </motion.div>

          {/* Orbits Background */}
          <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none opacity-20">
            <div className="w-[300px] h-[300px] rounded-full border border-gray-600"></div>
            <div className="absolute w-[500px] h-[500px] rounded-full border border-gray-600"></div>
            <div className="absolute w-[700px] h-[700px] rounded-full border border-gray-600 hidden md:block"></div>
          </div>

          {/* Floating Skills */}
          {skillsList.map((skill, i) => {
            // Determine ring based on index
            let radius = 150; // default for mobile
            if (typeof window !== 'undefined' && window.innerWidth > 768) {
               if (i < 6) radius = 180;
               else if (i < 15) radius = 280;
               else radius = 380;
            } else {
               if (i < 8) radius = 140;
               else if (i < 16) radius = 220;
               else radius = 300;
            }

            // Calculate angle
            const angle = (i * (360 / (i < 6 ? 6 : i < 15 ? 9 : 7))) * (Math.PI / 180);
            
            // Randomize slightly for organic look
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, x: 0, y: 0 }}
                whileInView={{ opacity: 1, x, y }}
                transition={{ duration: 1, delay: i * 0.05, type: "spring", stiffness: 50 }}
                className="absolute z-10"
              >
                <div className="px-4 py-2 rounded-full bg-[#111113] border border-gray-700 text-gray-300 text-sm whitespace-nowrap shadow-lg hover:border-accent hover:text-accent transition-colors hover:scale-110 cursor-default">
                  {skill}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
