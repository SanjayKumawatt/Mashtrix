import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin } from 'lucide-react';
import logo from "../assets/logo.png"

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Header wali links only
  const footerLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Solutions', path: '/services' },
    { name: 'Platforms', path: '/products' },
    { name: 'Contact us', path: '/contact' },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          
          {/* --- LEFT SIDE: Company Name, Logo, Description (Span 5 cols) --- */}
          <div className="lg:col-span-5 space-y-6">
            {/* Logo Area */}
            <div className="flex items-center gap-3">
              <img src={logo} className='h-12' alt="" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-900 dark:text-white leading-none tracking-tight">
                  MASHTRIX
                </span>
                <span className="text-[0.65rem] font-bold text-gray-500 dark:text-gray-400 tracking-wider uppercase mt-0.5">
                  Technologies Pvt Ltd
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
              We design and deliver intelligent software systems that enable automation, operational efficiency, and informed decision-making for modern businesses.
            </p>
          </div>

          {/* --- MIDDLE: Header Links (Span 3 cols) --- */}
          <div className="lg:col-span-3 lg:pl-8">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6">
              Menu
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- RIGHT SIDE: Address & Email (Span 4 cols) --- */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6">
              Get in Touch
            </h3>
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Plot No. 27, Flat No. F-2, Shiva Colony,<br />
                  Civil Lines, Shyam Nagar (Jaipur),<br />
                  Jaipur, Rajasthan, India, 302019
                </span>
              </div>
              
              {/* Email */}
              <a href="mailto:support@mashtrix.in" className="flex items-center gap-3 group w-fit">
                <div className="bg-white dark:bg-gray-800 p-2 rounded-full border border-gray-200 dark:border-gray-700 group-hover:border-blue-500 transition-colors">
                  <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  support@mashtrix.in
                </span>
              </a>

            </div>
          </div>

        </div>

        {/* --- BOTTOM: Copyright & Legal --- */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <p className="text-xs text-gray-500 dark:text-gray-500">
            &copy; {currentYear} Mashtrix Technologies Pvt Ltd. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-xs text-gray-500 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-xs text-gray-500 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;