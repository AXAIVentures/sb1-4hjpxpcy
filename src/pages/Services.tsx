import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Globe, Share2, TrendingUp, Bot, Headphones, 
  FileText, Phone, Calendar, Palette, BarChart,
  Database, FileCheck, User, Linkedin, Mail, ArrowRight
} from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const coreServices = [
    {
      icon: Globe,
      title: 'Website & Application Development',
      description: 'AI-assisted development for fast, secure, and responsive web solutions that drive business growth and user engagement.',
      path: '/services/web-development',
      features: ['Responsive Design', 'AI-Assisted Development', 'Enterprise Security', 'SEO Optimized']
    },
    {
      icon: Share2,
      title: 'Social Media Automation',
      description: 'AI-powered scheduling, posting, and engagement across all social media platforms to maximize your online presence.',
      path: '/services/social-media-automation',
      features: ['Smart Scheduling', 'Auto Engagement', 'Growth Analytics', 'Multi-Platform Management']
    },
    {
      icon: TrendingUp,
      title: 'YouTube SEO',
      description: 'AI optimization strategies for ranking, growth, and monetization success on YouTube with proven results.',
      path: '/services/youtube-seo',
      features: ['Keyword Optimization', 'Thumbnail Design', 'Content Strategy', 'Analytics Tracking']
    },
    {
      icon: Bot,
      title: 'Chatbot Development (Multilingual)',
      description: '24/7 multilingual bots for websites, WhatsApp, and Messenger with human-like conversations and smart learning.',
      path: '/services/chatbot-development',
      features: ['24/7 Availability', 'Multilingual Support', 'Platform Integration', 'Smart Learning']
    },
    {
      icon: Headphones,
      title: 'Customer Support Agents',
      description: 'Human-like AI agents with multilingual support and CRM integration for exceptional customer service experience.',
      path: '/services/customer-support',
      features: ['24/7 Support', 'CRM Integration', 'Multilingual', 'Escalation Management']
    },
    {
      icon: FileText,
      title: 'Content Creation',
      description: 'SEO-optimized blogs, ads, and social media content powered by AI for maximum engagement and conversion.',
      path: '/services/content-creation',
      features: ['SEO Optimization', 'Multi-Format Content', 'Brand Voice Consistency', 'Performance Tracking']
    },
    {
      icon: Phone,
      title: 'AI Automated Phone Calls',
      description: 'Automated appointment reminders, sales calls, and customer surveys with natural voice technology.',
      path: '/services/phone-calls',
      features: ['Natural Voice', 'Appointment Reminders', 'Sales Calls', 'Survey Automation']
    },
    {
      icon: Calendar,
      title: 'AI Automated Appointments',
      description: 'Smart booking system with Google and Outlook calendar integration for seamless scheduling management.',
      path: '/services/appointments',
      features: ['Calendar Integration', 'Smart Scheduling', 'Automated Reminders', 'Conflict Resolution']
    }
  ];

  const additionalServices = [
    {
      icon: Palette,
      title: 'Logo Design',
      description: 'Professional logo design that represents your brand identity and values with creative excellence.',
      path: '/services/logo-design'
    },
    {
      icon: BarChart,
      title: 'Creating Dashboards',
      description: 'Interactive dashboards for data visualization and business intelligence to drive informed decisions.',
      path: '/services/dashboards'
    },
    {
      icon: Database,
      title: 'Data Analysis',
      description: 'Advanced data analysis and insights to drive business decisions with actionable intelligence.',
      path: '/services/data-analysis'
    },
    {
      icon: FileCheck,
      title: 'Data Cleansing & Transformation',
      description: 'Clean and transform your data for better accuracy, usability, and business intelligence.',
      path: '/services/data-cleansing'
    },
    {
      icon: User,
      title: 'CV Creation',
      description: 'Professional CV and resume creation that stands out to employers and showcases your expertise.',
      path: '/services/cv-creation'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn Profile Optimization',
      description: 'Optimize your LinkedIn profile for better visibility, networking, and professional opportunities.',
      path: '/services/linkedin-optimization'
    },
    {
      icon: Mail,
      title: 'Automated Email Response System',
      description: 'Intelligent email automation for customer communication, support, and marketing campaigns.',
      path: '/services/email-automation'
    }
  ];

  return (
    <>
      <Helmet>
        <title>All Services | AI-Powered Business Solutions - AX AI Ventures</title>
        <meta name="description" content="Explore our complete range of AI-powered services including web development, social media automation, chatbots, content creation, and more. Transform your business with AI." />
        <meta name="keywords" content="AI services, business automation, web development, social media automation, chatbot development, content creation, AI solutions" />
      </Helmet>

      <div className="pt-16 light-green-bg">
        {/* Hero Section */}
        <section className="py-20 hero-pattern relative overflow-hidden">
          {/* Loading animation overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-gray-100 to-white animate-pulse opacity-20"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center text-black"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 relative z-10 text-black">
                Our AI Services
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8 relative z-10 text-black">
                Comprehensive AI-powered solutions designed to transform every aspect of your business operations and drive growth
              </p>
              <Link
                to="/contact"
                className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2 relative z-10 shadow-lg"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </div>
          
          {/* Loading dots animation */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </section>

        {/* Core Services */}
        <section ref={ref} className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Core <span className="text-gradient">AI Services</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our flagship AI-powered solutions that transform business operations through automation and intelligence
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {coreServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Link to={service.path} className="block">
                    <div className="bg-gray-50 rounded-2xl p-8 card-hover h-full">
                      <div className="flex items-start space-x-6">
                        <div className="gradient-olive w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                          <service.icon className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                            {service.title}
                          </h3>
                          <p className="text-gray-600 mb-6 leading-relaxed">
                            {service.description}
                          </p>
                          
                          <div className="mb-6">
                            <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                            <ul className="grid grid-cols-2 gap-2">
                              {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center text-sm text-gray-600">
                                  <div className="w-2 h-2 bg-olive-500 rounded-full mr-3"></div>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="flex items-center text-olive-600 font-medium group">
                            <span>Learn More</span>
                            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Additional <span className="text-gradient">Services</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Complementary services to support your complete business transformation journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {additionalServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 card-hover border border-gray-100 h-full"
                >
                  <div className="gradient-olive w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="flex items-center text-green-600 font-medium group">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Benefits */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our AI Services?
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">24/7</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Always Available</h3>
                <p className="text-gray-600">Our AI solutions work around the clock to serve your customers and automate your processes.</p>
              </div>
              
              <div className="text-center">
                <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">AI</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Cutting-Edge Technology</h3>
                <p className="text-gray-600">Leverage the latest AI technologies to stay ahead of the competition and drive innovation.</p>
              </div>
              
              <div className="text-center">
                <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">∞</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Scalable Solutions</h3>
                <p className="text-gray-600">Our AI services grow with your business, handling increased demand without additional overhead.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 gradient-olive">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
                Choose from our comprehensive range of AI services to automate, optimize, and grow your business
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Get Started Today
                </Link>
                <a
                  href="tel:+923353312233"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-green-700 transition-all duration-300"
                >
                  Call +92 335 331 2233
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;