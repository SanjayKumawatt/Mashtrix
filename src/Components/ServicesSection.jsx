import React from 'react';
import { motion } from 'framer-motion';
import { 
  BrainCircuit, 
  Laptop, 
  Database, 
  Cog, 
  TrendingUp, 
  Rocket, 
  CheckCircle2 
} from 'lucide-react';

const ServicesSection = () => {

  const services = [
    {
      id: 1,
      title: "AI Platform & Intelligent Solution Development",
      description: "We design and develop custom AI platforms tailored to specific business requirements. Our solutions are built with flexibility and scalability in mind, allowing organizations to adapt models, workflows, and data pipelines as needs evolve.",
      icon: <BrainCircuit size={32} />,
      features: [
        "Predictive analytics and forecasting systems",
        "Intelligent decision-support tools",
        "Recommendation and personalization engines",
        "Natural language processing (NLP) applications",
        "Computer vision and visual intelligence solutions"
      ],
      footer: "Each AI platform is designed with clear objectives, measurable outcomes, and robust engineering practices to ensure reliable performance beyond experimentation."
    },
    {
      id: 2,
      title: "Custom Software Development Services",
      description: "We provide end-to-end custom software development services, covering the full product lifecycle from design to deployment and maintenance.",
      icon: <Laptop size={32} />,
      features: [
        "Web applications and backend system development",
        "SaaS product engineering",
        "Enterprise-grade application development",
        "API-driven and microservices-based platforms",
        "Legacy system modernization and refactoring"
      ],
      footer: "We prioritize clean code, modular design, and secure development practices to ensure long-term maintainability and scalability."
    },
    {
      id: 3,
      title: "Data Engineering & Analytics Solutions",
      description: "Data is the foundation of intelligent systems. We help organizations design and implement data platforms that support analytics, reporting, and AI workloads.",
      icon: <Database size={32} />,
      features: [
        "Data pipeline architecture and implementation",
        "Data ingestion from multiple structured and unstructured sources",
        "Data modeling and transformation",
        "Business intelligence and reporting dashboards",
        "Real-time and batch analytics systems"
      ],
      footer: "These systems enable organizations to gain visibility into operations, monitor performance, and make data-driven decisions."
    },
    {
      id: 4,
      title: "Automation & Workflow Engineering",
      description: "We build intelligent automation solutions that reduce manual effort, improve accuracy, and streamline business operations.",
      icon: <Cog size={32} />,
      features: [
        "Business process automation",
        "Workflow orchestration systems",
        "Rule-based and AI-assisted decision logic",
        "System-to-system integrations",
        "Event-driven and asynchronous processing"
      ],
      footer: "Automation solutions are designed to integrate seamlessly with existing tools and platforms."
    },
    {
      id: 5,
      title: "IT Consulting & Scalability Engineering",
      description: "We assist organizations in planning and optimizing software systems for growth and reliability.",
      icon: <TrendingUp size={32} />,
      features: [
        "System architecture planning",
        "Performance optimization and load handling",
        "Reliability and availability planning",
        "Cost and resource optimization strategies",
        "Technical audits and improvement roadmaps"
      ],
      footer: ""
    },
    {
      id: 6,
      title: "Product Engineering for Startups",
      description: "We support startups at different stages of their journey by helping them:",
      icon: <Rocket size={32} />,
      features: [
        "Build MVPs and early-stage platforms",
        "Validate product ideas quickly",
        "Prepare systems for scale",
        "Improve performance, reliability, and user experience"
      ],
      footer: ""
    }
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="relative py-20 bg-white dark:bg-gray-900 transition-colors duration-300" id="services">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-blue-50 dark:bg-blue-900/10 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-indigo-50 dark:bg-indigo-900/10 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 dark:text-blue-400 font-bold tracking-wider uppercase text-sm"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl md:text-5xl font-bold text-gray-900 dark:text-white"
          >
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Technology Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            From custom AI platforms to enterprise-grade software, we deliver end-to-end engineering solutions.
          </motion.p>
        </div>

        {/* --- Grid Layout --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={cardVariants}
              className="group relative flex flex-col h-full bg-gray-50/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-3xl p-8 hover:shadow-xl hover:bg-white dark:hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 mb-6 rounded-2xl bg-white dark:bg-gray-700 shadow-sm border border-gray-100 dark:border-gray-600 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                {service.description}
              </p>

              {/* Feature List */}
              <ul className="space-y-3 mb-8 flex-grow">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Footer Note (if exists) */}
              {service.footer && (
                <div className="pt-6 mt-auto border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                    {service.footer}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesSection;