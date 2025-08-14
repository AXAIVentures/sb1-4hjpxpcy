import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TrendingUp, Search, Video, Eye, DollarSign, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const YouTubeSEO = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Search,
      title: 'Keyword Optimization',
      description: 'AI-powered keyword research and optimization for maximum discoverability.'
    },
    {
      icon: Video,
      title: 'Content Strategy',
      description: 'Data-driven content strategies that align with trending topics and audience interests.'
    },
    {
      icon: Eye,
      title: 'Thumbnail Optimization',
      description: 'AI-analyzed thumbnail designs that increase click-through rates significantly.'
    },
    {
      icon: Users,
      title: 'Audience Analysis',
      description: 'Deep audience insights to create content that resonates with your target viewers.'
    },
    {
      icon: TrendingUp,
      title: 'Ranking Improvement',
      description: 'Proven strategies to improve search rankings and suggested video appearances.'
    },
    {
      icon: DollarSign,
      title: 'Monetization Growth',
      description: 'Optimization strategies focused on increasing revenue and subscriber growth.'
    }
  ];

  const benefits = [
    {
      metric: '400%',
      description: 'Average increase in video views'
    },
    {
      metric: '250%',
      description: 'Improvement in search rankings'
    },
    {
      metric: '180%',
      description: 'Growth in subscriber acquisition'
    },
    {
      metric: '320%',
      description: 'Increase in monetization revenue'
    }
  ];

  const services = [
    'Keyword Research & Analysis',
    'Video Title Optimization',
    'Description Enhancement',
    'Thumbnail Design & Testing',
    'Tags & Metadata Optimization',
    'Playlists Strategy',
    'Analytics & Performance Tracking',
    'Competitor Analysis',
    'Content Calendar Planning',
    'Monetization Strategy'
  ];

  return (
    <>
      <Helmet>
        <title>YouTube SEO Services | AI-Powered Video Optimization - AX AI Ventures</title>
        <meta name="description" content="Boost your YouTube channel with AI-powered SEO optimization. Increase views, rankings, and monetization with our proven YouTube growth strategies." />
        <meta name="keywords" content="YouTube SEO, video optimization, YouTube ranking, video marketing, YouTube growth, monetization strategies, video SEO services" />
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
                <TrendingUp className="h-20 w-20" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                YouTube SEO Services
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
                AI optimization strategies for ranking, growth, and monetization success
              </p>
              <Link
                to="/contact"
                className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
              >
                <span>Grow Your Channel</span>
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
                YouTube Optimization Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive SEO strategies powered by AI to maximize your YouTube success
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

        {/* Services List */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our YouTube SEO Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Complete optimization package to boost your channel's performance
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-lg p-6 shadow-lg flex items-center space-x-4"
                >
                  <div className="gradient-olive w-8 h-8 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="font-semibold text-gray-900">{service}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                YouTube Growth Results
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Real performance improvements our clients achieve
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
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our YouTube SEO Process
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
                  Channel Analysis
                </h3>
                <p className="text-gray-600">
                  Comprehensive audit of your current channel performance and optimization opportunities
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
                  Strategy Development
                </h3>
                <p className="text-gray-600">
                  Custom SEO strategy based on your niche, audience, and growth goals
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
                  Implementation & Monitoring
                </h3>
                <p className="text-gray-600">
                  Execute optimization strategies and continuously monitor performance for improvements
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
                Ready to Dominate YouTube?
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
                Let our AI-powered YouTube SEO strategies grow your channel and maximize your revenue
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Start Growing Today
                </Link>
                <a
                  href="tel:+923353312233"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-olive-700 transition-all duration-300"
                >
                  Get Free Analysis
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default YouTubeSEO;