import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BrainCircuit, 
  Code2, 
  Database, 
  Workflow, 
  LineChart, 
  Rocket, 
  CheckCircle2, 
  ChevronRight 
} from 'lucide-react';

const Services = () => {

  const servicesData = [
    {
      id: "ai",
      title: "AI Platform & Intelligent Solution Development",
      description: "We design and develop custom AI platforms tailored to specific business requirements. Our solutions are built with flexibility and scalability in mind, allowing organizations to adapt models, workflows, and data pipelines as needs evolve.",
      features: [
        "Predictive analytics and forecasting systems",
        "Intelligent decision-support tools",
        "Recommendation and personalization engines",
        "Natural language processing (NLP) applications",
        "Computer vision and visual intelligence solutions"
      ],
      footer: "Each AI platform is designed with clear objectives, measurable outcomes, and robust engineering practices to ensure reliable performance beyond experimentation.",
      icon: <BrainCircuit size={32} />,
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop" // AI Brain/Network
    },
    {
      id: "software",
      title: "Custom Software Development Services",
      description: "We provide end-to-end custom software development services, covering the full product lifecycle from design to deployment and maintenance.",
      features: [
        "Web applications and backend system development",
        "SaaS product engineering",
        "Enterprise-grade application development",
        "API-driven and microservices-based platforms",
        "Legacy system modernization and refactoring"
      ],
      footer: "We prioritize clean code, modular design, and secure development practices to ensure long-term maintainability and scalability.",
      icon: <Code2 size={32} />,
      image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2070&auto=format&fit=crop" // Coding/Monitor
    },
    {
      id: "data",
      title: "Data Engineering & Analytics Solutions",
      description: "Data is the foundation of intelligent systems. We help organizations design and implement data platforms that support analytics, reporting, and AI workloads.",
      features: [
        "Data pipeline architecture and implementation",
        "Data ingestion from multiple structured and unstructured sources",
        "Data modeling and transformation",
        "Business intelligence and reporting dashboards",
        "Real-time and batch analytics systems"
      ],
      footer: "These systems enable organizations to gain visibility into operations, monitor performance, and make data-driven decisions.",
      icon: <Database size={32} />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" // Data Viz/Charts
    },
    {
      id: "automation",
      title: "Automation & Workflow Engineering",
      description: "We build intelligent automation solutions that reduce manual effort, improve accuracy, and streamline business operations.",
      features: [
        "Business process automation",
        "Workflow orchestration systems",
        "Rule-based and AI-assisted decision logic",
        "System-to-system integrations",
        "Event-driven and asynchronous processing"
      ],
      footer: "Automation solutions are designed to integrate seamlessly with existing tools and platforms.",
      icon: <Workflow size={32} />,
      image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=1974&auto=format&fit=crop" // Automation/Robotics abstract
    },
    {
      id: "consulting",
      title: "IT Consulting & Scalability Engineering",
      description: "We assist organizations in planning and optimizing software systems for growth and reliability.",
      features: [
        "System architecture planning",
        "Performance optimization and load handling",
        "Reliability and availability planning",
        "Cost and resource optimization strategies",
        "Technical audits and improvement roadmaps"
      ],
      footer: null,
      icon: <LineChart size={32} />,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" // Meeting/Strategy
    },
    {
      id: "startups",
      title: "Product Engineering for Startups",
      description: "We support startups at different stages of their journey by helping them:",
      features: [
        "Build MVPs and early-stage platforms",
        "Validate product ideas quickly",
        "Prepare systems for scale",
        "Improve performance, reliability, and user experience"
      ],
      footer: null,
      icon: <Rocket size={32} />,
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" // Team/Startup Vibe
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">
      
      {/* ================= HEADER ================= */}
      <section className="relative py-20 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our <span className="text-blue-600">Services</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
              End-to-end engineering solutions designed for scalability, performance, and real-world impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICES LIST (ZIG-ZAG) ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        {servicesData.map((service, index) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col gap-12 items-center ${
              index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
            }`}
          >
            
            {/* --- Text Content Side --- */}
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-2">
                {service.icon}
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                {service.title}
              </h2>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3 pt-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 dark:text-gray-200">{feature}</span>
                  </li>
                ))}
              </ul>

              {service.footer && (
                <div className="pt-4 border-l-4 border-blue-200 dark:border-blue-900 pl-4 mt-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                    {service.footer}
                  </p>
                </div>
              )}
            </div>

            {/* --- Image Side --- */}
            <div className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group border border-gray-100 dark:border-gray-800">
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-transparent mix-blend-multiply z-10 pointer-events-none"></div>
                
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-[350px] lg:h-[450px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* ================= BOTTOM CTA ================= */}
      <section className="py-20 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
        <div className="text-center max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Need a custom solution?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Whether you need a full-scale AI platform or a specialized microservice, our team is ready to engineer it.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/30"
          >
            Talk to an Engineer <ChevronRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Services;