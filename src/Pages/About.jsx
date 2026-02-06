import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Eye, Lightbulb, ChevronRight, CheckCircle2 } from 'lucide-react';
import AdditionalSections from '../Components/Additional';

const About = () => {
  
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">
      
      {/* ================= 1. PAGE HEADER ================= */}
      <section className="relative py-20 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About <span className="text-blue-600">Mashtrix</span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <ChevronRight size={14} />
              <span className="text-blue-600">About Us</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 2. MAIN STORY & TECH IMAGE ================= */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            
            {/* --- Text Content --- */}
            <motion.div variants={itemVariants}>
              <div className="inline-block mb-4 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
                Our Story
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                From Vision to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Production-Ready</span> Intelligent Software
              </h2>

              <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                <p>
                  <strong className="text-gray-900 dark:text-white">MASHTRIX TECHNOLOGIES PRIVATE LIMITED</strong> was founded with a clear objective: to build practical, reliable, and scalable AI-powered software that delivers measurable business outcomes.
                </p>
                <p>
                  We believe artificial intelligence should be <strong>accessible, explainable, and dependable</strong> - not experimental or fragile. Our team combines strong engineering discipline with modern AI techniques to develop software platforms that businesses can deploy and operate with confidence.
                </p>
                <p>
                  Rather than focusing on one-off implementations, we emphasize long-term system design, maintainability, and scalability. This allows our clients to evolve their platforms as their business grows.
                </p>
              </div>
            </motion.div>

            {/* --- Tech Image --- */}
            <motion.div variants={itemVariants} className="relative">
              {/* Background Decoration */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl opacity-20 blur-xl dark:opacity-40"></div>
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800">
                <img 
                  // Abstract Tech Image (Data/Nodes)
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" 
                  alt="Advanced AI Technology Architecture" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Gradient for Text readability if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent mix-blend-multiply"></div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ================= 3. MISSION, VISION & WHY (Cards) ================= */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            
            {/* Mission Card */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 group">
              <div className="w-12 h-12 mb-6 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <Target size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To design and deliver intelligent software systems that enable automation, operational efficiency, and informed decision-making for modern businesses.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 group">
              <div className="w-12 h-12 mb-6 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Eye size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To become a trusted technology partner for organizations adopting AI-driven platforms and advanced digital solutions.
              </p>
            </motion.div>

            {/* Why Mashtrix Card (Highlighted) */}
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-900 to-indigo-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
              
              <div className="w-12 h-12 mb-6 bg-white/10 rounded-xl flex items-center justify-center text-blue-200">
                <Lightbulb size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-bold mb-3">Why Mashtrix Exists</h3>
              <p className="text-blue-100/90 leading-relaxed">
                Many organizations struggle to convert ideas into stable solutions. 
                <span className="block mt-2 font-semibold text-white">We bridge this gap.</span>
                Turning concepts into engineered platforms, MVPs, and scalable systems that perform reliably in real-world environments.
              </p>
            </motion.div>

          </motion.div>
        </div>
      </section>

      <section>
        <AdditionalSections/>
        
      </section>

      {/* ================= 4. CORE VALUES STRIP ================= */}
      <section className="py-16 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              "Engineering Excellence",
              "Production-Ready AI",
              "Scalable Systems",
              "Data Security"
            ].map((val, index) => (
              <div key={index} className="flex flex-col items-center gap-2 group">
                <div className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <CheckCircle2 size={24} />
                </div>
                <span className="font-semibold text-gray-700 dark:text-gray-300">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;