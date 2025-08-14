import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Globe, Share2, TrendingUp, Bot, Headphones, 
  FileText, Phone, Calendar, Palette, BarChart,
  Database, FileCheck, User, Linkedin, Mail
} from 'lucide-react';

const AllServices = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const mainServices = [
    {
      icon: Globe,
      title: 'Website & Application Development',
      description: 'AI-assisted development for fast, secure, and responsive web solutions that drive business growth.',
      features: ['Responsive Design', 'AI-Assisted Development', 'Enterprise Security', 'SEO Optimized'],
      industries: ['E-commerce', 'Healthcare', 'Financial Services', 'Education']
    },
    {
      icon: Share2,
      title: 'Social Media Automation',
      description: 'AI-powered scheduling, posting, and engagement across all social media platforms.',
      features: ['Smart Scheduling', 'Auto Engagement', 'Growth Analytics', 'Multi-Platform Management'],
      industries: ['Marketing Agencies', 'E-commerce', 'Personal Brands', 'Startups']
    },
    {
      icon: TrendingUp,
      title: 'YouTube SEO',
      description: 'AI optimization strategies for ranking, growth, and monetization success on YouTube.',
      features: ['Keyword Optimization', 'Thumbnail Design', 'Content Strategy', 'Analytics Tracking'],
      industries: ['Content Creators', 'Educational Channels', 'Business Channels', 'Entertainment']
    },
    {
      icon: Bot,
      title: 'Chatbot Development',
      description: '24/7 multilingual bots for websites, WhatsApp, and Messenger with human-like conversations.',
      features: ['24/7 Availability', 'Multilingual Support', 'Platform Integration', 'Smart Learning'],
      industries: ['E-commerce', 'Customer Service', 'Healthcare', 'Real Estate']
    },
    {
      icon: Headphones,
      title: 'Customer Support Agents',
      description: 'Human-like AI agents with multilingual support and CRM integration for exceptional service.',
      features: ['24/7 Support', 'CRM Integration', 'Multilingual', 'Escalation Management'],
      industries: ['SaaS Companies', 'E-commerce', 'Financial Services', 'Healthcare']
    },
    {
      icon: FileText,
      title: 'Content Creation',
      description: 'SEO-optimized blogs, ads, and social media content powered by AI for maximum engagement.',
      features: ['SEO Optimization', 'Multi-Format Content', 'Brand Voice Consistency', 'Performance Tracking'],
      industries: ['Marketing Agencies', 'E-commerce', 'Technology', 'Professional Services']
    },
    {
      icon: Phone,
      title: 'AI Automated Phone Calls',
      description: 'Automated appointment reminders, sales calls, and customer surveys with natural voice.',
      features: ['Natural Voice', 'Appointment Reminders', 'Sales Calls', 'Survey Automation'],
      industries: ['Healthcare', 'Real Estate', 'Professional Services', 'Automotive']
    },
    {
      icon: Calendar,
      title: 'AI Automated Appointments',
      description: 'Smart booking system with Google and Outlook calendar integration for seamless scheduling.',
      features: ['Calendar Integration', 'Smart Scheduling', 'Automated Reminders', 'Conflict Resolution'],
      industries: ['Healthcare', 'Professional Services', 'Beauty & Wellness', 'Consulting']
    }
  ];

  const additionalServices = [
    {
      icon: Palette,
      title: 'Logo Design',
      description: 'Professional logo design that represents your brand identity and values.'
    },
    {
      icon: BarChart,
      title: 'Creating Dashboards',
      description: 'Interactive dashboards for data visualization and business intelligence.'
    },
    {
      icon: Database,
      title: 'Data Analysis',
      description: 'Advanced data analysis and insights to drive business decisions.'
    },
    {
      icon: FileCheck,
      title: 'Data Cleansing & Transformation',
      description: 'Clean and transform your data for better accuracy and usability.'
    },
    {
      icon: User,
      title: 'CV Creation',
      description: 'Professional CV and resume creation that stands out to employers.'
    },
    {
      icon: Linkedin,
      title: 'LinkedIn Profile Optimization',
      description: 'Optimize your LinkedIn profile for better visibility and networking.'
    },
    {
      icon: Mail,
      title: 'Automated Email Response System',
      description: 'Intelligent email automation for customer communication and support.'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-white" id="all-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Complete <span className="text-gradient">AI Service Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive AI-powered solutions designed to transform every aspect of your business operations
          </p>
        </motion.div>

        {/* Main Services */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Core AI Services</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 card-hover"
              >
                <div className="flex items-start space-x-6">
                  <div className="gradient-olive w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-semibold text-gray-900 mb-4">
                      {service.title}
                    </h4>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Key Features:</h5>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-600">
                              <div className="w-2 h-2 bg-olive-500 rounded-full mr-3"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">Industries:</h5>
                        <ul className="space-y-2">
                          {service.industries.map((industry, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-600">
                              <div className="w-2 h-2 bg-olive-300 rounded-full mr-3"></div>
                              {industry}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Additional Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: (index + mainServices.length) * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6 card-hover"
              >
                <div className="gradient-olive w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Service Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 bg-gray-50 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Why Choose Our AI Services?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">24/7</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Always Available</h4>
              <p className="text-gray-600">Our AI solutions work around the clock to serve your customers and automate your processes.</p>
            </div>
            
            <div className="text-center">
              <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">AI</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Cutting-Edge Technology</h4>
              <p className="text-gray-600">Leverage the latest AI technologies to stay ahead of the competition and drive innovation.</p>
            </div>
            
            <div className="text-center">
              <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">∞</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Scalable Solutions</h4>
              <p className="text-gray-600">Our AI services grow with your business, handling increased demand without additional overhead.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AllServices;