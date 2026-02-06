import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  GitMerge, 
  Eye, 
  BrainCircuit, 
  Cloud, 
  Check, 
  Zap, 
  Target, 
  ChevronRight 
} from 'lucide-react';

import img from "../assets/vision.png"

const Products = () => {

  const productsData = [
    {
      id: "matrixsense",
      name: "MatrixSense AI",
      subtitle: "Advanced Analytics & Decision Intelligence Platform",
      description: "MatrixSense AI enables organizations to transform raw data into actionable intelligence. The platform processes data from multiple sources and applies analytics and machine learning models to generate insights, forecasts, and performance indicators.",
      icon: <BarChart3 size={32} />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop", // Data Dashboard
      capabilities: [
        "Data ingestion from databases, APIs, files, and third-party systems",
        "Data cleaning, normalization, and transformation pipelines",
        "Predictive analytics and forecasting models",
        "Trend analysis and anomaly detection",
        "Custom dashboards and visualization layers",
        "Role-based access and reporting"
      ],
      useCases: [
        "Business intelligence and KPI monitoring",
        "Sales and demand forecasting",
        "Operational performance analysis",
        "Risk and anomaly detection",
        "Strategic planning and decision support"
      ]
    },
    {
      id: "flowmatrix",
      name: "FlowMatrix Automate",
      subtitle: "AI-Powered Workflow Automation Platform",
      description: "FlowMatrix Automate is designed to streamline complex workflows by combining rule-based automation with intelligent decision logic.",
      icon: <GitMerge size={32} />,
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop", // Connected Systems/Workflow
      capabilities: [
        "Intelligent workflow orchestration",
        "Rule-based and AI-assisted decisions",
        "Integration with internal and third-party systems",
        "Event-driven execution",
        "Monitoring, logging, and performance tracking"
      ],
      useCases: [
        "Operations and admin workflow automation",
        "Data synchronization across systems",
        "Automated approvals and validations",
        "Process optimization and reporting"
      ]
    },
    {
      id: "visionmatrix",
      name: "VisionMatrix AI",
      subtitle: "Computer Vision & Visual Intelligence Platform",
      description: "VisionMatrix AI enables organizations to deploy image and video intelligence solutions efficiently.",
      icon: <Eye size={32} />,
      image: img, // Eye/Lens/Vision
      capabilities: [
        "Image classification and tagging",
        "Object detection and tracking",
        "Video analytics and frame-level insights",
        "Custom model training and evaluation",
        "Secure inference and data access"
      ],
      useCases: [
        "Quality inspection and defect detection",
        "Surveillance and monitoring analytics",
        "Asset tracking and visual analysis"
      ]
    },
    {
      id: "knowledgematrix",
      name: "KnowledgeMatrix AI",
      subtitle: "Enterprise Knowledge Base & AI Search Platform",
      description: "KnowledgeMatrix AI centralizes organizational knowledge and enables intelligent search across documents and internal systems.",
      icon: <BrainCircuit size={32} />,
      image: "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=2070&auto=format&fit=crop", // Library/Digital Brain
      capabilities: [
        "AI-powered enterprise search",
        "Smart document indexing",
        "Context-aware responses",
        "Secure access control",
        "Continuous learning from usage patterns"
      ],
      useCases: [] // None provided in prompt, hiding section dynamically if empty
    },
    {
      id: "scalematrix",
      name: "ScaleMatrix Cloud",
      subtitle: "Cloud Scalability & Performance Optimization Services",
      description: "ScaleMatrix Cloud focuses on helping organizations design systems that scale reliably and efficiently.",
      icon: <Cloud size={32} />,
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop", // Cloud/Global Network
      capabilities: [
        "Architecture planning and optimization",
        "Performance tuning",
        "Reliability and availability engineering",
        "Resource and cost optimization"
      ],
      useCases: [] // None provided
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">
      
      {/* ================= PAGE HEADER ================= */}
      <section className="relative py-24 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-50 -mr-20 -mt-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              AI Platforms & <span className="text-blue-600">Products</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our platforms represent continuous internal R&D and real-world engineering experience. Each product is modular, scalable, and adaptable across industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= PRODUCTS LIST ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
        {productsData.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col gap-12 lg:items-start ${
              index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
            }`}
          >
            
            {/* --- Left Side: Product Details --- */}
            <div className="flex-1 space-y-8">
              {/* Header Info */}
              <div>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white mb-6 shadow-lg shadow-blue-500/30">
                  {product.icon}
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {product.name}
                </h2>
                <h3 className="text-lg font-medium text-blue-600 dark:text-blue-400">
                  {product.subtitle}
                </h3>
                <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Two Column Layout for Capabilities & Use Cases */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Capabilities Column */}
                <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-2 mb-4 text-gray-900 dark:text-white font-bold uppercase text-sm tracking-wider">
                    <Zap size={18} className="text-yellow-500" /> Core Capabilities
                  </div>
                  <ul className="space-y-3">
                    {product.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                        <Check size={16} className="text-blue-500 mt-0.5 shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Use Cases Column (Only show if exists) */}
                {product.useCases && product.useCases.length > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                    <div className="flex items-center gap-2 mb-4 text-gray-900 dark:text-white font-bold uppercase text-sm tracking-wider">
                      <Target size={18} className="text-blue-600 dark:text-blue-400" /> Use Cases
                    </div>
                    <ul className="space-y-3">
                      {product.useCases.map((useCase, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></div>
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* --- Right Side: Product Image --- */}
            <div className="flex-1 w-full lg:sticky lg:top-24 h-fit">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 group">
                {/* Tech Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent z-10 pointer-events-none"></div>
                
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-[400px] lg:h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-semibold border border-white/30">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    Production Ready
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* ================= CTA SECTION ================= */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Want to see these in action?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Request a demo to understand how our Matrix platforms can accelerate your business intelligence.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            Request a Demo <ChevronRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Products;