import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Share2, RefreshCw } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">
      
      {/* Header */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          
          {/* Introduction */}
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              <strong>MASHTRIX TECHNOLOGIES PRIVATE LIMITED</strong> is committed to protecting the privacy and personal information of visitors, users, and clients.
            </p>
          </div>

          {/* Information We Collect */}
          <section className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3 mb-4 text-blue-600 dark:text-blue-400">
              <Eye size={24} />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Information We Collect</h2>
            </div>
            <ul className="space-y-3">
              {[
                "Personal details such as name, email, phone number, and company information",
                "Business and project-related information shared during inquiries",
                "Technical data such as IP address, browser type, and usage patterns"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How We Use Information */}
          <section className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3 mb-4 text-blue-600 dark:text-blue-400">
              <Shield size={24} />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">How We Use Information</h2>
            </div>
            <ul className="space-y-3">
              {[
                "Respond to inquiries and provide services",
                "Communicate updates and information",
                "Improve website functionality and content",
                "Conduct internal analysis and research"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Data Protection */}
          <section>
            <div className="flex items-center gap-3 mb-3 text-gray-900 dark:text-white">
              <Lock size={20} className="text-blue-600" />
              <h3 className="text-lg font-bold">Data Protection</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed pl-8">
              We implement reasonable security measures to protect information from unauthorized access or misuse.
            </p>
          </section>

          {/* Data Sharing */}
          <section>
            <div className="flex items-center gap-3 mb-3 text-gray-900 dark:text-white">
              <Share2 size={20} className="text-blue-600" />
              <h3 className="text-lg font-bold">Data Sharing</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed pl-8">
              We do not sell or trade personal information. Data is shared only when required by law or for service delivery.
            </p>
          </section>

          {/* Policy Updates */}
          <section>
            <div className="flex items-center gap-3 mb-3 text-gray-900 dark:text-white">
              <RefreshCw size={20} className="text-blue-600" />
              <h3 className="text-lg font-bold">Policy Updates</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed pl-8">
              This policy may be updated periodically. Continued use of the website implies acceptance of changes.
            </p>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;