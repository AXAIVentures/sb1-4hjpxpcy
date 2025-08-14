import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FileText, Search, TrendingUp, Users, Edit, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const ContentCreation = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'AI-powered keyword research and content optimization for maximum search engine visibility.'
    },
    {
      icon: Edit,
      title: 'Multi-Format Content',
      description: 'Create blogs, articles, social media posts, ads, and marketing copy across all formats.'
    },
    {
      icon: Target,
      title: 'Audience Targeting',
      description: 'Content tailored to your specific audience demographics and engagement preferences.'
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Analytics and insights to measure content performance and optimize strategies.'
    },
    {
      icon: Users,
      title: 'Brand Voice Consistency',
      description: 'Maintain consistent brand voice and messaging across all content channels.'
    },
    {
      icon: FileText,
      title: 'Content Calendar',
      description: 'Strategic content planning and scheduling for consistent publishing schedules.'
    }
  ];

  const contentTypes = [
    'Blog Posts & Articles',
    'Social Media Content',
    'Email Marketing Copy',
    'Website Copy',
    'Product Descriptions',
    'Ad Copy & Headlines',
    'Press Releases',
    'Video Scripts'
  ];

  const benefits = [
    {
      metric: '300%',
      description: 'Increase in content production speed'
    },
    {
      metric: '85%',
      description: 'Improvement in SEO rankings'
    },
    {
      metric: '250%',
      description: 'Growth in organic traffic'
    },
    {
      metric: '90%',
      description: 'Consistency in brand messaging'
    }
  ];

  const industries = [
    'Technology & SaaS',
    'E-commerce & Retail',
    'Healthcare & Medical',
    'Financial Services',
    'Real Estate',
    'Education & Training',
    'Professional Services',
    'Manufacturing'
  ];

  return (
    <>
      <Helmet>
        <title>AI Content Creation Services | SEO-Optimized Content - AX AI Ventures</title>
        <meta name="description" content="Professional AI-powered content creation for blogs, social media, ads, and marketing copy. SEO-optimized content that drives traffic and engagement." />
        <meta name="keywords" content="AI content creation, SEO content writing, blog writing services, social media content, marketing copy, automated content generation" />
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
                <FileText className="h-20 w-20" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                AI Content Creation
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
                SEO-optimized blogs, ads, and social media content powered by AI for maximum engagement
              </p>
              <Link
                to="/contact"
                className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
              >
                <span>Start Creating Content</span>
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
                Content Creation Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                AI-powered content creation tools that deliver high-quality, engaging content at scale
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

        {/* Content Types */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Content Types We Create
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive content solutions for all your marketing and communication needs
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {contentTypes.map((type, index) => (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900">{type}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Industries We Serve
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized content creation for diverse industry verticals and business needs
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <motion.div
                  key={industry}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900">{industry}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Content Performance Results
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Measurable improvements in content performance and business outcomes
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
                Our Content Creation Process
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
                  Strategy & Planning
                </h3>
                <p className="text-gray-600">
                  Analyze your brand, audience, and goals to develop a comprehensive content strategy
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
                  AI-Powered Creation
                </h3>
                <p className="text-gray-600">
                  Generate high-quality, SEO-optimized content using advanced AI tools and techniques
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
                  Optimization & Delivery
                </h3>
                <p className="text-gray-600">
                  Review, optimize, and deliver content that drives engagement and achieves your goals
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
                Ready to Scale Your Content?
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
                Let AI create high-quality, engaging content that drives traffic and converts visitors
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Start Creating Today
                </Link>
                <a
                  href="tel:+923353312233"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-olive-700 transition-all duration-300"
                >
                  Get Content Strategy
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContentCreation;