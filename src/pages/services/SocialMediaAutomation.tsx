import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Share2, Calendar, TrendingUp, Users, BarChart, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const SocialMediaAutomation = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'AI-powered scheduling to post at optimal times for maximum engagement across all platforms.'
    },
    {
      icon: MessageSquare,
      title: 'Auto Engagement',
      description: 'Automated responses and engagement strategies to maintain active community interaction.'
    },
    {
      icon: TrendingUp,
      title: 'Growth Analytics',
      description: 'Advanced analytics and reporting to track growth metrics and optimize performance.'
    },
    {
      icon: Users,
      title: 'Audience Targeting',
      description: 'AI-driven audience analysis and targeting for improved reach and engagement rates.'
    },
    {
      icon: BarChart,
      title: 'Performance Tracking',
      description: 'Comprehensive performance monitoring with actionable insights and recommendations.'
    },
    {
      icon: Share2,
      title: 'Multi-Platform Management',
      description: 'Seamless management across Facebook, Instagram, Twitter, LinkedIn, and more.'
    }
  ];

  const platforms = [
    'Facebook', 'Instagram', 'Twitter', 'LinkedIn', 
    'YouTube', 'TikTok', 'Pinterest', 'Snapchat'
  ];

  const benefits = [
    {
      metric: '300%',
      description: 'Average increase in engagement rates'
    },
    {
      metric: '75%',
      description: 'Time saved on social media management'
    },
    {
      metric: '250%',
      description: 'Growth in follower acquisition'
    },
    {
      metric: '90%',
      description: 'Consistency in posting schedules'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Social Media Automation | AI-Powered Social Media Management - AX AI Ventures</title>
        <meta name="description" content="Automate your social media with AI-powered scheduling, posting, and engagement. Grow your audience across all platforms with intelligent social media automation." />
        <meta name="keywords" content="social media automation, AI social media management, automated posting, social media scheduling, engagement automation, social media growth" />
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
                <Share2 className="h-20 w-20" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Social Media Automation
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
                AI-powered scheduling, posting, and engagement across all social media platforms
              </p>
              <Link
                to="/contact"
                className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
              >
                <span>Automate Your Social Media</span>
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
                Automation Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive social media automation tools powered by artificial intelligence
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

        {/* Supported Platforms */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Supported Platforms
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Manage all your social media accounts from one centralized dashboard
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

        {/* Benefits & Results */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Proven Results
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our clients see dramatic improvements in their social media performance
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
                Ready to Scale Your Social Media?
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
                Let AI handle your social media so you can focus on growing your business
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
                  Schedule a Demo
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default SocialMediaAutomation;