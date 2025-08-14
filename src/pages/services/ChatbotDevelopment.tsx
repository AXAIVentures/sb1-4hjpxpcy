import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Bot, MessageSquare, Globe, Clock, Zap, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const ChatbotDevelopment = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: MessageSquare,
      title: '24/7 Availability',
      description: 'Round-the-clock customer support with instant responses to inquiries and requests.'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Communicate with customers in their preferred language with AI-powered translation.'
    },
    {
      icon: Zap,
      title: 'Instant Responses',
      description: 'Lightning-fast response times that keep customers engaged and satisfied.'
    },
    {
      icon: Shield,
      title: 'Secure Integration',
      description: 'Enterprise-grade security with seamless integration into your existing systems.'
    },
    {
      icon: Clock,
      title: 'Smart Learning',
      description: 'AI that learns from interactions to provide increasingly accurate responses.'
    },
    {
      icon: Bot,
      title: 'Human-like Conversations',
      description: 'Natural language processing for conversations that feel genuinely human.'
    }
  ];

  const platforms = [
    'Website Chat Widget',
    'WhatsApp Business',
    'Facebook Messenger',
    'Telegram',
    'Slack Integration',
    'Discord Bots',
    'SMS/Text Messaging',
    'Voice Assistants'
  ];

  const benefits = [
    {
      metric: '90%',
      description: 'Reduction in response time'
    },
    {
      metric: '24/7',
      description: 'Availability for customers'
    },
    {
      metric: '85%',
      description: 'Customer satisfaction rate'
    },
    {
      metric: '60%',
      description: 'Decrease in support costs'
    }
  ];

  const useCases = [
    {
      title: 'Customer Support',
      description: 'Handle common inquiries, troubleshooting, and support tickets automatically.'
    },
    {
      title: 'Lead Generation',
      description: 'Qualify leads, collect contact information, and schedule appointments.'
    },
    {
      title: 'E-commerce Assistant',
      description: 'Help customers find products, process orders, and track shipments.'
    },
    {
      title: 'FAQ Automation',
      description: 'Instantly answer frequently asked questions with accurate information.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Chatbot Development | AI-Powered Conversational Bots - AX AI Ventures</title>
        <meta name="description" content="Custom AI chatbot development for websites, WhatsApp, and Messenger. 24/7 multilingual customer support with human-like conversations and smart learning capabilities." />
        <meta name="keywords" content="chatbot development, AI chatbots, WhatsApp bots, Messenger bots, customer support automation, conversational AI, multilingual chatbots" />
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
                <Bot className="h-20 w-20" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Chatbot Development
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
                24/7 multilingual bots for websites, WhatsApp, and Messenger with human-like conversations
              </p>
              <Link
                to="/contact"
                className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
              >
                <span>Build Your Chatbot</span>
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
                Advanced Chatbot Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Intelligent conversational AI that enhances customer experience and automates support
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

        {/* Platforms */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Supported Platforms
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Deploy your chatbot across multiple platforms to reach customers wherever they are
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {platforms.map((platform, index) => (
                <motion.div
                  key={platform}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900">{platform}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Chatbot Use Cases
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Versatile AI solutions for various business needs and customer interactions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-gray-50 rounded-xl p-8"
                >
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {useCase.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Chatbot Performance Results
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Measurable improvements in customer service and operational efficiency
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

        {/* CTA */}
        <section className="py-20 gradient-olive">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Deploy Your AI Chatbot?
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
                Transform your customer service with intelligent chatbots that work around the clock
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Start Building
                </Link>
                <a
                  href="tel:+923353312233"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-olive-700 transition-all duration-300"
                >
                  Get Demo
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ChatbotDevelopment;