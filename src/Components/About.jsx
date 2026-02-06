import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Layers, Sparkles } from 'lucide-react';

const AboutSection = () => {
  
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="relative py-20 bg-white dark:bg-gray-900 overflow-hidden transition-colors duration-300" id="about">
      
      {/* Background Decoration (Subtle Grid) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Top Section: Narrative (Split Layout) --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
        >
          {/* Left Column: Text Content */}
          <div className="text-left">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold tracking-wide uppercase">
              <Sparkles size={14} /> About Us
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
              From Vision to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 leading-snug">Production-Ready</span> Intelligent Software
            </motion.h2>

            <motion.div variants={itemVariants} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed space-y-6">
              <p>
                <strong className="text-gray-900 dark:text-white">MASHTRIX TECHNOLOGIES PRIVATE LIMITED</strong> was founded with a clear objective: to build practical, reliable, and scalable AI-powered software that delivers measurable business outcomes.
              </p>
              <p>
                We believe artificial intelligence should be <span className="text-blue-600 dark:text-blue-400 font-medium">accessible, explainable, and dependable</span> - not experimental or fragile. Our team combines strong engineering discipline with modern AI techniques to develop software platforms that businesses can deploy and operate with confidence.
              </p>
              <p>
                Rather than focusing on one-off implementations, we emphasize long-term system design, maintainability, and scalability.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Tech Image */}
          <motion.div variants={imageVariants} className="relative group perspective-1000">
            {/* Decorative colored gradient blob behind image */}
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500"></div>
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100/10 dark:border-gray-700/50 group-hover:scale-[1.02] transition-transform duration-500">
              {/* Overlay for better text contrast if needed, and dark mode blend */}
              <div className="absolute inset-0 bg-blue-900/10 dark:bg-blue-900/30 mix-blend-overlay z-10 pointer-events-none"></div>
              
              {/* Image Source - Using a high quality Unsplash tech placeholder that fits the theme */}
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Advanced Technology and Data Network" 
                className="w-full h-auto object-cover transform scale-105 group-hover:scale-100 transition-transform duration-700 ease-in-out"
              />
            </div>
          </motion.div>
        </motion.div>


        {/* --- Bottom Section: Mission, Vision, Why (Cards) - (UNCHANGED) --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          
          {/* Card 1: Mission */}
          <motion.div variants={itemVariants} className="group relative p-8 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 mb-6 bg-blue-100 dark:bg-blue-900/40 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
              <Target size={24} strokeWidth={2.5} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To design and deliver intelligent software systems that enable automation, operational efficiency, and informed decision-making for modern businesses.
            </p>
          </motion.div>

          {/* Card 2: Vision */}
          <motion.div variants={itemVariants} className="group relative p-8 bg-gray-50 dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 mb-6 bg-indigo-100 dark:bg-indigo-900/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300">
              <Eye size={24} strokeWidth={2.5} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To become a trusted technology partner for organizations adopting AI-driven platforms and advanced digital solutions.
            </p>
          </motion.div>

          {/* Card 3: Why Mashtrix */}
          <motion.div variants={itemVariants} className="group relative p-8 bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-white">
            <div className="w-12 h-12 mb-6 bg-white/10 rounded-2xl flex items-center justify-center text-blue-200 group-hover:scale-110 transition-transform duration-300">
              <Layers size={24} strokeWidth={2.5} />
            </div>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              Why Mashtrix?
            </h3>
            <p className="text-blue-100/90 leading-relaxed">
              Many organizations struggle to convert ideas into stable solutions. 
              <span className="block mt-2 font-medium text-white">
                We exist to bridge this gap.
              </span>
              Turning concepts into engineered platforms, MVPs, and scalable systems that perform reliably in real-world environments.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;