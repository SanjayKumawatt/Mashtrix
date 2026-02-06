import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Maximize, 
  ShieldCheck, 
  Zap, 
  BrainCircuit, 
  Terminal, 
  Database, 
  Workflow, 
  Cloud,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ExpertiseSection = () => {

  // --- Data Arrays for Clean Loop ---
  
  const engineeringApproach = [
    {
      icon: <Code2 size={24} />,
      title: "Clean Architecture",
      desc: "Clean, maintainable system architecture"
    },
    {
      icon: <Maximize size={24} />,
      title: "Scalable Design",
      desc: "Scalable and modular software design"
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Security First",
      desc: "Data security and compliance awareness"
    },
    {
      icon: <Zap size={24} />,
      title: "High Performance",
      desc: "Performance optimization and system reliability"
    }
  ];

  const focusAreas = [
    {
      icon: <BrainCircuit size={28} />,
      title: "AI-Driven Platforms",
      desc: "AI-driven platforms and intelligent applications"
    },
    {
      icon: <Terminal size={28} />,
      title: "Custom Software",
      desc: "Custom-built software products and enterprise systems"
    },
    {
      icon: <Database size={28} />,
      title: "Data Intelligence",
      desc: "Data engineering, analytics, and decision intelligence"
    },
    {
      icon: <Workflow size={28} />,
      title: "Automation Solutions",
      desc: "Automation-first and integration-driven solutions"
    },
    {
      icon: <Cloud size={28} />,
      title: "Cloud Architecture",
      desc: "Cloud-ready, scalable, and performance-optimized architectures"
    }
  ];

  // --- Animations ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section className="relative py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-indigo-100 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Header & Introduction --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Building Intelligent, Scalable Software for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Modern Businesses</span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            At <strong>MASHTRIX TECHNOLOGIES PRIVATE LIMITED</strong>, we work at the intersection of artificial intelligence, software engineering, and data systems to build intelligent digital products that solve real-world business challenges.
          </motion.p>
          
          <motion.p variants={itemVariants} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            We partner with startups, growing companies, and enterprises to design AI-powered platforms, automation systems, and custom software solutions that move from concept to deployment with reliability and performance in mind.
          </motion.p>
        </motion.div>


        {/* --- Part 1: Engineering Approach (Grid) --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="mb-24"
        >
          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center flex items-center justify-center gap-3">
            {/* <span className="w-8 h-[2px] bg-blue-600 rounded-full"></span> */}
            Our Engineering Approach
            {/* <span className="w-8 h-[2px] bg-blue-600 rounded-full"></span> */}
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringApproach.map((item, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 transition-colors"
              >
                <div className="w-12 h-12 mb-4 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>


        {/* --- Part 2: Core Focus Areas (Cards) --- */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Core Focus Areas</h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Whether you are launching a new digital product or modernizing existing systems, Mashtrix provides the technical expertise required to build and scale.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="group p-8 bg-white dark:bg-gray-900 rounded-3xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl group-hover:scale-110 transition-transform">
                    {area.icon}
                  </div>
                  {/* <ArrowRight className="text-gray-300 dark:text-gray-700 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" size={20} /> */}
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {area.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* --- CTA Section --- */}
          <motion.div 
            variants={itemVariants} 
            className="mt-16 text-center"
          >
            <Link 
              to="/get-started"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
            >
              Start Building with Mashtrix
              <ChevronRight size={20} strokeWidth={3} />
            </Link>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default ExpertiseSection;