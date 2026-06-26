import { motion } from 'framer-motion';
import { BarChart3, Database, Bot, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: "Data Analysis",
    icon: <BarChart3 className="w-8 h-8 text-accent" />,
    bullets: [
      "Data Cleaning",
      "SQL Querying",
      "Excel Reporting",
      "Pattern Finding",
      "Business Insights"
    ]
  },
  {
    title: "Database Management",
    icon: <Database className="w-8 h-8 text-accent" />,
    bullets: [
      "Database Tables",
      "SQL Operations",
      "Data Organization",
      "Query Optimization Basics",
      "Structured Reporting"
    ]
  },
  {
    title: "AI-Powered Analytics",
    icon: <Bot className="w-8 h-8 text-accent" />,
    bullets: [
      "GenAI Tools",
      "Data Interpretation",
      "Insight Generation",
      "Business Problem Solving",
      "Analytics Workflow Support"
    ]
  }
];

export default function Services() {
  return (
    <section id="Services" className="py-24 relative bg-[#111113]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Specialized solutions for data-driven decision making
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateY: 20, y: 30 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group relative bg-[#151316] rounded-3xl p-8 border border-gray-800 hover:border-accent transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(255,223,0,0.15)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Image Area Placeholder */}
              <div className="w-full h-40 bg-gray-900 rounded-2xl mb-8 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500 border border-gray-800">
                <div className="absolute inset-0 bg-dot-grid opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#111113] to-gray-900">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-accent transition-colors">{service.title}</h3>
              
              <ul className="space-y-3">
                {service.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start text-gray-400 group-hover:text-gray-300 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-accent mr-3 flex-shrink-0 opacity-70 group-hover:opacity-100" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
