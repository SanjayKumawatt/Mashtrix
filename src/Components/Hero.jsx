import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Animation variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full min-h-[90vh]  pb-30 flex items-center bg-[#F9FAFB] dark:bg-gray-950 overflow-hidden transition-colors duration-300">
      
      {/* ================= BACKGROUND ELEMENTS ================= */}
      
      {/* 1. RIGHT SIDE: Large Tech Arcs (The Circular HUD) */}
      <div className="absolute -right-[10%] top-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none select-none opacity-80 dark:opacity-40">
        <motion.svg 
          viewBox="0 0 500 500" 
          className="w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className="stop-slate-300 dark:stop-slate-700" stopOpacity="0.1" />
              <stop offset="100%" className="stop-slate-400 dark:stop-slate-600" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <circle cx="250" cy="250" r="240" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" fill="none" />
          <circle cx="250" cy="250" r="200" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" fill="none" strokeDasharray="10 10" />
          <path d="M 250, 50 A 200, 200 0 0, 1 450, 250" fill="none" stroke="url(#grad1)" strokeWidth="40" strokeLinecap="butt" className="opacity-50" />
          <path d="M 250, 450 A 200, 200 0 0, 1 50, 250" fill="none" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="20" strokeLinecap="butt" />
          <circle cx="250" cy="250" r="140" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" fill="none" />
          <path d="M 250, 120 A 130, 130 0 0, 1 380, 250" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="4" fill="none" />
        </motion.svg>
      </div>

      {/* 2. RIGHT CORNER: The "Glow" Overlay */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-white via-white/50 to-transparent dark:from-blue-900/20 dark:via-gray-900/10 dark:to-transparent opacity-80 pointer-events-none z-0" />

      {/* 3. LEFT SIDE: Network/Constellation Mesh */}
      <div className="absolute left-0 top-0 w-[50%] h-full pointer-events-none opacity-40 dark:opacity-20">
        <svg className="w-full h-full" viewBox="0 0 400 600">
          <circle cx="50" cy="100" r="3" className="fill-slate-300 dark:fill-slate-600" />
          <circle cx="150" cy="50" r="3" className="fill-slate-300 dark:fill-slate-600" />
          <circle cx="120" cy="200" r="3" className="fill-slate-300 dark:fill-slate-600" />
          <circle cx="30" cy="300" r="3" className="fill-slate-300 dark:fill-slate-600" />
          <line x1="50" y1="100" x2="150" y2="50" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <line x1="50" y1="100" x2="120" y2="200" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <line x1="120" y1="200" x2="30" y2="300" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <line x1="150" y1="50" x2="120" y2="200" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <path d="M 0 0 L 100 0 L 0 100 Z" className="fill-slate-100 dark:fill-slate-900" opacity="0.5" />
        </svg>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-12">
        <motion.div 
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          
          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-[4rem] font-serif font-bold text-[#0f172a] dark:text-white leading-[1.1] mb-6 tracking-tight">
            Engineering Intelligent Software. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              Enabling Scalable Digital Systems.
            </span>
          </motion.h1>

          {/* Sub-tags */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm md:text-[0.95rem] font-bold text-[#0f172a] dark:text-gray-300 mb-8 font-sans">
            <span>AI Software Development</span>
            <span className="text-gray-400">•</span>
            <span>Intelligent Automation</span>
            <span className="text-gray-400">•</span>
            <span>Data Platforms</span>
            <span className="text-gray-400">•</span>
            <span>Enterprise IT Services</span>
          </motion.div>

          {/* Description Paragraph */}
          <motion.div variants={itemVariants} className="text-base md:text-lg text-gray-700 dark:text-gray-300 mb-10 font-medium tracking-wide leading-relaxed max-w-3xl space-y-4">
            <p>
              <strong className="text-blue-900 dark:text-blue-300">MASHTRIX TECHNOLOGIES PRIVATE LIMITED</strong> is an Indian technology startup specializing in the design, development, and deployment of AI-powered software platforms and modern IT solutions. We help businesses adopt intelligent systems that improve efficiency, automate operations, and support data-driven decision-making at scale.
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-base">
              Our work spans artificial intelligence, custom software engineering, data platforms, and cloud-ready system architecture. We focus on building production-grade solutions that are secure, scalable, and engineered for long-term growth.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-5">
            <Link 
              to="/about"
              className="group flex items-center gap-4 pl-8 pr-2 py-3 bg-gray-900 dark:bg-white rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-white dark:text-gray-900 font-semibold text-lg">
                Read More
              </span>
              <div className="bg-white dark:bg-gray-900 rounded-full p-2.5 shadow-sm group-hover:rotate-45 transition-transform duration-300">
                <ChevronRight className="w-5 h-5 text-gray-900 dark:text-white" strokeWidth={3} />
              </div>
            </Link>

            <Link 
              to="/contact"
              className="group flex items-center gap-4 pl-8 pr-2 py-3 bg-gradient-to-r from-blue-700 to-indigo-600 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-white font-semibold text-lg">
                Contact Us
              </span>
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2.5 shadow-sm group-hover:rotate-45 transition-transform duration-300">
                <ChevronRight className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;