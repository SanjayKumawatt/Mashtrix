import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Scale, Globe, AlertCircle, Copyright } from 'lucide-react';

const TermsOfService = () => {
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
              Terms & Conditions
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Please read these terms carefully before using our services.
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
          className="space-y-10"
        >
          
          <div className="p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl text-blue-800 dark:text-blue-200">
            <p className="font-medium">
              By using this website, you agree to the following terms.
            </p>
          </div>

          <div className="grid gap-10">
            
            {/* Website Use */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 mt-1">
                  <Globe size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Website Use</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    All content is provided for informational purposes only.
                  </p>
                </div>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 mt-1">
                  <Copyright size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Intellectual Property</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    All website content is the intellectual property of <strong>MASHTRIX TECHNOLOGIES PRIVATE LIMITED</strong> unless stated otherwise.
                  </p>
                </div>
              </div>
            </div>

            {/* Service Engagement */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 mt-1">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Service Engagement</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Services are subject to separate written agreements.
                  </p>
                </div>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 mt-1">
                  <AlertCircle size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Limitation of Liability</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    The company is not liable for damages arising from website use.
                  </p>
                </div>
              </div>
            </div>

            {/* Governing Law */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 mt-1">
                  <Scale size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Governing Law</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    These terms are governed by the laws of India.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;