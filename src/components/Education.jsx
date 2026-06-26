import { motion } from 'framer-motion';
import { GraduationCap, Lightbulb, Trophy } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function Education() {
  return (
    <section id="Education" className="py-24 relative bg-[#111113]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Education
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Building a strong foundation in technology and data analytics
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-surface rounded-2xl p-8 border border-gray-800 hover:border-accent hover:shadow-[0_0_30px_rgba(255,223,0,0.15)] transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <GraduationCap className="text-accent w-6 h-6" />
            </div>
            <div className="text-xs font-bold tracking-widest text-gray-500 mb-2">DEGREE</div>
            <h3 className="text-xl font-bold text-white mb-2">B.Tech in Computer Science & Engineering (AI)</h3>
            <p className="text-gray-400 mb-4">Kakinada Institute of Engineering and Technology</p>
            <div className="inline-block px-3 py-1 bg-gray-900 rounded text-sm text-gray-300">2023 – 2027</div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface rounded-2xl p-8 border border-gray-800 hover:border-accent hover:shadow-[0_0_30px_rgba(255,223,0,0.15)] transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Lightbulb className="text-accent w-6 h-6" />
            </div>
            <div className="text-xs font-bold tracking-widest text-gray-500 mb-2">FOCUS AREAS</div>
            <h3 className="text-xl font-bold text-white mb-2">Data Analytics & Database Management</h3>
            <p className="text-gray-400">
              Specializing in SQL, Python, Excel, data analysis, database management, and problem-solving for business insights.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-surface rounded-2xl p-8 border border-gray-800 hover:border-accent hover:shadow-[0_0_30px_rgba(255,223,0,0.15)] transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Trophy className="text-accent w-6 h-6" />
            </div>
            <div className="text-xs font-bold tracking-widest text-gray-500 mb-2">HIGHLIGHTS</div>
            <ul className="text-gray-400 space-y-3">
              <li className="flex items-start">
                <span className="text-accent mr-2 mt-1">•</span>
                Practiced SQL queries, Python basics, Excel reporting, and data analysis
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2 mt-1">•</span>
                Building strong analytical and communication skills
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2 mt-1">•</span>
                Preparing for Data Analyst roles with hands-on learning
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
