import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Globe, Share2, TrendingUp, Bot, Headphones, 
  FileText, Phone, Calendar, Palette, BarChart,
  Database, FileCheck, User, Linkedin, Mail, Workflow, ArrowRight
} from 'lucide-react';

const AllServicesGrid = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const allServices = [
    {
      icon: Globe,
      title: 'Website & Application Development',
      description: 'AI-assisted development for fast, secure, and responsive web solutions that drive business growth and user engagement.',
      category: 'core'
    },
    {
      icon: Share2,
      title: 'Social Media Automation',
      description: 'AI-powered scheduling, posting, and engagement across all social media platforms to maximize your online presence.',
      category: 'core'
    },
    {
      icon: TrendingUp,
      title: 'YouTube SEO',
      description: 'AI optimization strategies for ranking, growth, and monetization success on YouTube with proven results.',
      category: 'core'
    },
    {
      icon: Bot,
      title: 'Chatbot Development (Multilingual)',
      description: '24/7 multilingual bots for websites, WhatsApp, and Messenger with human-like conversations and smart learning.',
      category: 'core'
    },
    {
      icon: Headphones,
      title: 'Customer Support Agents',
      description: 'Human-like AI agents with multilingual support and CRM integration for exceptional customer service experience.',
      category: 'core'
    },
    {
      icon: FileText,
      title: 'Content Creation',
      description: 'SEO-optimized blogs, ads, and social media content powered by AI for maximum engagement and conversion.',
      category: 'core'
    },
    {
      icon: Phone,
      title: 'AI Automated Phone Calls',
      description: 'Automated appointment reminders, sales calls, and customer surveys with natural voice technology.',
      category: 'core'
    },
    {
      icon: Calendar,
      title: 'AI Automated Appointments',
      description: 'Smart booking system with Google and Outlook calendar integration for seamless scheduling management.',
      category: 'core'
    },
    {
      icon: Palette,
      title: 'Logo Design',
      description: 'Professional logo design that represents your brand identity and values with creative excellence.',
      category: 'additional'
    },
    {
      icon: BarChart,
      title: 'Creating Dashboards',
      description: 'Interactive dashboards for data visualization and business intelligence to drive informed decisions.',
      category: 'additional'
    },
    {
      icon: Database,
      title: 'Data Analysis',
      description: 'Advanced data analysis and insights to drive business decisions with actionable intelligence.',
      category: 'additional'
    },
    {
      icon: FileCheck,
      title: 'Data Cleansing & Transformation',
      description: 'Clean and transform your data for better accuracy, usability, and business intelligence.',
      category: 'additional'
    },
    {
      icon: User,
      title: 'CV Creation',
      description: 'Professional CV and resume creation that stands out to employers and showcases your expertise.',
      category: 'additional'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn Profile Optimization',
      description: 'Optimize your LinkedIn profile for better visibility, networking, and professional opportunities.',
      category: 'additional'
    },
    {
      icon: Mail,
      title: 'Automated Email Response System',
      description: 'Intelligent email automation for customer communication, support, and marketing campaigns.',
      category: 'additional'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gray-50" id="all-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            All Our <span className="text-gradient">AI Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive AI-powered solutions designed to transform every aspect of your business operations and drive growth
          </p>
        </motion.div>

        {/* All Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {allServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-lg card-hover border border-gray-100 h-full flex flex-col"
            >
              <div className="gradient-olive w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="h-7 w-7 text-white" />
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-tight">
                {service.title}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                {service.description}
              </p>
              
              <button className="flex items-center text-olive-600 font-medium text-sm group hover:text-olive-700 transition-colors mt-auto">
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Service Categories Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Core AI Services</h3>
              <p className="text-gray-600 mb-4">
                Our flagship AI-powered solutions that transform business operations through automation, 
                intelligent customer service, and advanced digital marketing strategies.
              </p>
              <div className="flex items-center text-olive-600 font-medium">
                <span>9 Core Services Available</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Additional Services</h3>
              <p className="text-gray-600 mb-4">
                Complementary services including design, data analysis, and professional development 
                to support your complete business transformation journey.
              </p>
              <div className="flex items-center text-olive-600 font-medium">
                <span>7 Additional Services Available</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Global Service Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">24/7</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Always Available</h4>
              <p className="text-gray-600">Our AI solutions work around the clock to serve your customers globally.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">AI</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Cutting-Edge Technology</h4>
              <p className="text-gray-600">Leverage the latest AI technologies for competitive advantage.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">∞</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Scalable Solutions</h4>
              <p className="text-gray-600">Our services grow with your business without additional overhead.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AllServicesGrid;