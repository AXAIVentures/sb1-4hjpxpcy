import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import {
  Globe, Share2, TrendingUp, Bot, Headphones, 
  FileText, Phone, Calendar, ArrowRight
} from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Globe,
      title: 'Website & Application Development',
      description: 'AI-assisted development for fast, secure, and responsive web solutions.',
      path: '/services/web-development'
    },
    {
      icon: Share2,
      title: 'Social Media Automation',
      description: 'AI-powered scheduling, posting, and engagement across all platforms.',
      path: '/services/social-media-automation'
    },
    {
      icon: TrendingUp,
      title: 'YouTube SEO',
      description: 'AI optimization strategies for ranking, growth, and monetization.',
      path: '/services/youtube-seo'
    },
    {
      icon: Bot,
      title: 'Chatbot Development',
      description: '24/7 multilingual bots for websites, WhatsApp, and Messenger.',
      path: '/services/chatbot-development'
    },
    {
      icon: Headphones,
      title: 'Customer Support Agents',
      description: 'Human-like AI agents with multilingual support and CRM integration.',
      path: '/services/customer-support'
    },
    {
      icon: FileText,
      title: 'Content Creation',
      description: 'SEO-optimized blogs, ads, and social media content powered by AI.',
      path: '/services/content-creation'
    },
    {
      icon: Phone,
      title: 'AI Automated Phone Calls',
      description: 'Automated appointment reminders, sales calls, and customer surveys.',
      path: '/services/phone-calls'
    },
    {
      icon: Calendar,
      title: 'AI Automated Appointments',
      description: 'Smart booking system with Google and Outlook calendar integration.',
      path: '/services/appointments'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gray-50" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-gradient">AI Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive AI-powered solutions designed to automate, optimize, and transform your business operations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Link to={service.path} className="block">
                <div className="bg-white rounded-xl p-8 shadow-lg card-hover border border-gray-100 h-full">
                  <div className="gradient-olive w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center text-olive-600 font-medium group">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            to="/additional-services"
            className="inline-flex items-center space-x-2 text-olive-600 font-semibold text-lg hover:text-olive-700 transition-colors"
          >
            <span>View Additional Services</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;