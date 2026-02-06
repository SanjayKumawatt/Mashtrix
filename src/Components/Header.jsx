import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ChevronRight, Menu, X, Globe, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import logo from '../assets/logo.png'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  // Theme Toggle Logic
  useEffect(() => {
    // Check system preference on load or local storage if you implement persistence
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Solutions', path: '/services' },
    { name: 'Platforms', path: '/products' },
    { name: 'Contact us', path: '/contact' },
  ];

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-gray-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800 shadow-sm transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* --- Logo Section --- */}
          <Link to="/" className="flex items-center gap-1 group">
            <img src={logo} className='h-12' alt="" />
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-white leading-none tracking-tight font-sans">
                MASHTRIX
              </h1>
              <span className="text-[0.6rem] font-bold text-gray-400 tracking-wider uppercase mt-1">
                Technologies Pvt Ltd
              </span>
            </div>
          </Link>

          {/* --- Desktop Navigation --- */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-[15px] font-medium transition-colors duration-200 relative group ${
                    isActive 
                      ? 'text-blue-400' 
                      : 'text-gray-300  hover:text-blue-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {/* Active Link Dot Animation */}
                    {isActive && (
                      <motion.div 
                        layoutId="activeDot"
                        className="absolute -bottom-2 left-1/2 w-1 h-1 bg-blue-600 rounded-full -translate-x-1/2"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* --- Right Actions (Theme + Button) --- */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggler */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-800 text-yellow-400 hover:bg-gray-700 transition-colors"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* CTA Button */}
            <Link 
              to="/get-started"
              className="group relative flex items-center gap-2 pl-5 pr-2 py-2 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              <span className="text-gray-900 font-semibold text-sm tracking-wide">
                Get Started
              </span>
              <div className="bg-gray-900 rounded-full p-1.5 group-hover:rotate-45 transition-transform duration-300">
                <ChevronRight className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
            </Link>
          </div>

          {/* --- Mobile Menu Button --- */}
          <div className="lg:hidden flex items-center gap-4">
             <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-yellow-400"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-200 hover:text-blue-600 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- Mobile Dropdown Menu (With Animation) --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-gray-900 border-t border-gray-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-900/20 text-blue-400'
                        : 'text-gray-300 hover:bg-gray-800'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-4">
                <Link 
                  to="/get-started"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  Get Started <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;