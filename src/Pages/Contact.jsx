import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Send, CheckCircle2, Loader2, ChevronRight } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '', // Ye wo field hai jisse pata chalega user kiske liye request kar raha hai
    message: ''
  });

  const [formStatus, setFormStatus] = useState('idle'); // 'idle', 'submitting', 'success'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    // Simulate API Call (Yahan future mein backend connect hoga)
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', interest: '', message: '' });
      
      // 5 seconds baad success message hata do
      setTimeout(() => {
        setFormStatus('idle');
      }, 5000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
      
      {/* ================= HEADER SECTION ================= */}
      <section className="relative py-20 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Contact <span className="text-blue-600">Us</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-medium">
              Let’s Build Intelligent Systems Together
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTENT GRID ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* --- LEFT SIDE: COMPANY INFO --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Company Details
              </h2>
              
              {/* Company Name Card */}
              {/* <div className="bg-gradient-to-br from-gray-900 to-blue-900 dark:from-gray-800 dark:to-blue-950 p-6 rounded-2xl shadow-lg text-white mb-8">
                <p className="text-sm text-blue-200 uppercase tracking-wider font-semibold mb-2">Company Name</p>
                <h3 className="text-xl md:text-2xl font-bold leading-tight">
                  MASHTRIX TECHNOLOGIES PRIVATE LIMITED
                </h3>
              </div> */}
            </div>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Office Address</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Plot No. 27, Flat No. F-2,<br />
                    Shiva Colony, Civil Lines,<br />
                    Shyam Nagar (Jaipur),<br />
                    Jaipur, Rajasthan, India – 302019
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Email Us</h4>
                  <a href="mailto:contact@mashtixtechnologies.com" className="text-blue-600 dark:text-blue-400 hover:underline text-lg">
                    contact@mashtixtechnologies.com
                  </a>
                  <p className="text-sm text-gray-500 mt-1">We usually respond within 24 hours.</p>
                </div>
              </div>
            </div>
          </motion.div>


          {/* --- RIGHT SIDE: CONTACT FORM --- */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white"
                  placeholder="john@company.com"
                />
              </div>

              {/* Interest Dropdown (Important Request) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">What are you interested in?</label>
                <div className="relative">
                  <select 
                    name="interest"
                    required
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none dark:text-white cursor-pointer"
                  >
                    <option value="" disabled>Select a topic</option>
                    <option value="AI Platforms">AI Platform Development</option>
                    <option value="Custom Software">Custom Software Engineering</option>
                    <option value="Data Analytics">Data Engineering & Analytics</option>
                    <option value="Automation">Automation Solutions</option>
                    <option value="Consulting">IT Consulting</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Project Details</label>
                <textarea 
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white resize-none"
                  placeholder="Tell us a bit about your project goals..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={formStatus === 'submitting' || formStatus === 'success'}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {formStatus === 'submitting' ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>

              {/* Success Message (Replaces Alert) */}
              <AnimatePresence>
                {formStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300"
                  >
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <div>
                      <p className="font-bold">Message Sent Successfully!</p>
                      <p className="text-sm">Thank you. Our team will contact you shortly.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;