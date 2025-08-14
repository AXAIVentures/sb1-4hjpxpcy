import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Headphones, Clock, Globe, Users, MessageSquare, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const CustomerSupport = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock customer support with AI agents that never sleep or take breaks.'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Communicate with customers in their preferred language with AI-powered translation.'
    },
    {
      icon: MessageSquare,
      title: 'Human-like Conversations',
      description: 'Natural language processing for conversations that feel genuinely human and empathetic.'
    },
    {
      icon: Users,
      title: 'CRM Integration',
      description: 'Seamless integration with your existing CRM systems and customer databases.'
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'Enterprise-grade security with compliance to industry standards and regulations.'
    },
    {
      icon: Headphones,
      title: 'Escalation Management',
      description: 'Smart escalation to human agents when complex issues require personal attention.'
    }
  ];

  const channels = [
    'Live Chat Widget',
    'Email Support',
    'WhatsApp Business',
    'Facebook Messenger',
    'Telegram Support',
    'SMS/Text Support',
    'Voice Assistants',
    'Mobile App Integration'
  ];

  const benefits = [
    {
      metric: '95%',
      description: 'Customer satisfaction rate'
    },
    {
      metric: '24/7',
      description: 'Availability without breaks'
    },
    {
      metric: '80%',
      description: 'Reduction in response time'
    },
    {
      metric: '60%',
      description: 'Decrease in support costs'
    }
  ];

  const capabilities = [
    {
      title: 'Ticket Management',
      description: 'Automatically categorize, prioritize, and route support tickets to appropriate departments.'
    },
    {
      title: 'Knowledge Base Integration',
      description: 'Access and provide information from your knowledge base and FAQ sections instantly.'
    },
    {
      title: 'Order & Account Management',
      description: 'Help customers with order status, account updates, and billing inquiries.'
    },
    {
      title: 'Technical Troubleshooting',
      description: 'Guide customers through technical issues with step-by-step problem resolution.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>AI Customer Support Agents | 24/7 Multilingual Support - AX AI Ventures</title>
        <meta name="description" content="Deploy AI-powered customer support agents with 24/7 availability, multilingual support, and CRM integration. Human-like conversations that enhance customer satisfaction." />
        <meta name="keywords" content="AI customer support, automated customer service, multilingual support agents, 24/7 customer support, AI chat support, customer service automation" />
      </Helmet>

      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 gradient-olive hero-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center text-white"
            >
              <div className="flex justify-center mb-8">
                <Headphones className="h-20 w-20" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                AI Customer Support Agents
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
                Human-like AI agents with multilingual support and CRM integration for exceptional customer service
              </p>
              <Link
                to="/contact"
                className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
              >
                <span>Deploy AI Support</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section ref={ref} className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Advanced Support Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Intelligent customer support agents that provide exceptional service around the clock
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-8 card-hover"
                >
                  <div className="gradient-olive w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Support Channels */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Multi-Channel Support
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Provide consistent support across all customer communication channels
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {channels.map((channel, index) => (
                <motion.div
                  key={channel}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900">{channel}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Support Capabilities
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive support functions to handle all customer service needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={capability.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-gray-50 rounded-xl p-8"
                >
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    {capability.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {capability.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Performance Results */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Support Performance Results
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Measurable improvements in customer satisfaction and support efficiency
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.metric}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-4">
                    {benefit.metric}
                  </div>
                  <p className="text-gray-600 text-lg">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Implementation Process
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center"
              >
                <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  System Integration
                </h3>
                <p className="text-gray-600">
                  Connect AI agents with your existing CRM, knowledge base, and support systems
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-center"
              >
                <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Training & Customization
                </h3>
                <p className="text-gray-600">
                  Train AI agents on your specific products, services, and support procedures
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-center"
              >
                <div className="gradient-olive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Launch & Optimization
                </h3>
                <p className="text-gray-600">
                  Deploy AI agents and continuously optimize performance based on customer interactions
                </p>
              </motion.div>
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
                Ready to Transform Customer Support?
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
                Deploy AI-powered customer support agents that provide exceptional service 24/7
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Get Started Today
                </Link>
                <a
                  href="tel:+923353312233"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-olive-700 transition-all duration-300"
                >
                  Schedule Demo
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default CustomerSupport;