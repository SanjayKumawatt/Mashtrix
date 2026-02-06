import React from 'react';
import { motion } from 'framer-motion';
import { 
  Laptop, 
  ShoppingCart, 
  Factory, 
  Landmark, 
  HeartPulse, 
  Globe,
  KanbanSquare,
  Cpu,
  Database,
  Code,
  BookOpen,
  PenTool,
  Layers,
  Lightbulb
} from 'lucide-react';

// Animation Variants
const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const AdditionalSections = () => {
  return (
    <div className="w-full overflow-hidden">
      
      {/* ================= SECTION 1: INDUSTRIES WE SERVE ================= */}
      <section className="py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Industries We <span className="text-blue-600">Serve</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
               delivering tailored technology solutions across diverse sectors.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {[
              { icon: <Laptop />, name: "Technology & SaaS" },
              { icon: <ShoppingCart />, name: "Retail & E-commerce" },
              { icon: <Factory />, name: "Manufacturing & Logistics" },
              { icon: <Landmark />, name: "Finance & Business Services" },
              { icon: <HeartPulse />, name: "Healthcare & Education" },
              { icon: <Globe />, name: "Digital Enterprises" },
            ].map((ind, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="mb-3 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {React.cloneElement(ind.icon, { size: 32 })}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white text-center leading-tight">
                  {ind.name}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* ================= SECTION 2: PROJECTS (Ongoing Work) ================= */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative border-y border-gray-200 dark:border-gray-800">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={sectionVariants}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <KanbanSquare size={14} /> Selected Work
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Ongoing Initiatives
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                As a growing technology startup, we actively work on high-impact engineering problems.
                Detailed case studies will be published as projects mature.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: <Database />, text: "AI-driven analytics platforms" },
                  { icon: <Cpu />, text: "Intelligent automation systems" },
                  { icon: <Layers />, text: "Enterprise data platforms" },
                  { icon: <Code />, text: "Custom-built internal and client software modules" },
                ].map((item, idx) => (
                  <motion.div key={idx} variants={itemVariants} className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                      {item.icon}
                    </div>
                    <span className="font-medium text-gray-800 dark:text-gray-200">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Visual/Placeholder for Projects */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative h-full min-h-[400px] bg-gradient-to-br from-gray-900 to-blue-900 rounded-3xl p-8 flex flex-col justify-between overflow-hidden shadow-2xl"
            >
              {/* Decorative Blur */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="relative z-10">
                <h3 className="text-white text-2xl font-bold mb-2">Engineering in Progress</h3>
                <p className="text-blue-200 text-sm">We build in public. Case studies coming soon.</p>
              </div>

              {/* Code/Terminal Look */}
              <div className="relative z-10 bg-black/40 backdrop-blur-md rounded-xl p-4 font-mono text-xs text-green-400 border border-white/10 mt-8">
                <p>$ init project_alpha...</p>
                <p>$ loading modules...</p>
                <p className="text-white/50">$ deploying AI models... [OK]</p>
                <p className="text-white/50">$ optimizing database... [OK]</p>
                <span className="animate-pulse">_</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ================= SECTION 3: INSIGHTS ================= */}
      <section className="py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Insights & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Engineering</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Knowledge, Experiments & Learnings from our journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Technical Articles", 
                desc: "Deep dives on AI and software engineering.", 
                icon: <PenTool size={24} />,
                color: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400"
              },
              { 
                title: "System Design", 
                desc: "Architecture patterns and best practices.", 
                icon: <Layers size={24} />,
                color: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
              },
              { 
                title: "Product Learnings", 
                desc: "Lessons from building real-world products.", 
                icon: <BookOpen size={24} />,
                color: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400"
              },
              { 
                title: "Startup Engineering", 
                desc: "Experiences scaling a tech startup.", 
                icon: <Lightbulb size={24} />,
                color: "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
              },
            ].map((insight, index) => (
              <motion.div 
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={itemVariants}
                className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all duration-300 hover:bg-white dark:hover:bg-gray-900"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${insight.color}`}>
                  {insight.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {insight.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {insight.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AdditionalSections;