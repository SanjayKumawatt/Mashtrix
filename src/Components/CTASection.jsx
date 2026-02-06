import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Mail, ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      
      {/* ================= BACKGROUND ================= */}
      {/* Main Gradient Background - Consistent in both themes for high impact */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 dark:from-blue-950 dark:via-gray-900 dark:to-black z-0"></div>

      {/* Animated Background Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] z-0 pointer-events-none opacity-30">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="w-full h-full border border-white/10 rounded-full border-dashed"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-[100px] left-[100px] right-[100px] bottom-[100px] border border-white/10 rounded-full"
        />
      </div>
      
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none"></div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
            Ready to Engineer <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">
              The Future?
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-blue-100/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Partner with <span className="text-white font-semibold">Mashtrix Technologies</span> to build scalable AI platforms and intelligent software that drives real business growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            
            {/* Primary Button */}
            <Link 
              to="/contact"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-blue-900 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
            >
              Start a Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </Link>

            {/* Secondary Button */}
            <a 
              href="mailto:contact@mashtrix.com" // Replace with actual email logic
              className="group inline-flex items-center justify-center px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-semibold text-lg hover:bg-white/10 hover:border-white transition-all duration-300 w-full sm:w-auto"
            >
              <Mail className="mr-2 w-5 h-5" />
              Contact Sales
            </a>

          </div>

          <p className="mt-8 text-sm text-blue-200/60 font-medium">
            No commitment required. Let's discuss your idea first.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default CTASection;