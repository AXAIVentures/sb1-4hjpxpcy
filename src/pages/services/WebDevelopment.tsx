import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Globe, Zap, Shield, Smartphone, Code, Database, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const WebDevelopment = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Zap,
      title: 'AI-Assisted Development',
      description: 'Leverage artificial intelligence to accelerate development cycles and ensure optimal code quality.'
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Mobile-first approach ensuring perfect functionality across all devices and screen sizes.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Built-in security measures and compliance with industry standards for data protection.'
    },
    {
      icon: Code,
      title: 'Modern Technologies',
      description: 'Using cutting-edge frameworks and technologies for scalable, maintainable applications.'
    },
    {
      icon: Database,
      title: 'Database Optimization',
      description: 'Optimized database architecture for fast performance and efficient data management.'
    },
    {
      icon: Globe,
      title: 'SEO Optimized',
      description: 'Built with SEO best practices to improve search engine visibility and rankings.'
    }
  ];

  const industries = [
    'E-commerce & Retail',
    'Healthcare & Medical',
    'Financial Services',
    'Education & Training',
    'Real Estate',
    'Professional Services',
    'Manufacturing',
    'Technology Startups'
  ];

  const caseStudies = [
    {
      title: 'E-commerce Platform Transformation',
      challenge: 'Outdated platform with poor performance and user experience',
      solution: 'AI-powered recommendation system and modern responsive design',
      result: '300% increase in conversion rates and 50% faster loading times'
    },
    {
      title: 'Healthcare Management System',
      challenge: 'Complex workflow management for medical practitioners',
      solution: 'Custom web application with AI scheduling and patient management',
      result: '60% reduction in administrative time and improved patient satisfaction'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Website & Application Development | AI-Powered Web Solutions - AX AI Ventures</title>
        <meta name="description" content="Professional website and application development with AI assistance. Fast, secure, and responsive web solutions for businesses worldwide. Custom development services." />
        <meta name="keywords" content="website development, web application development, AI-powered development, responsive design, custom web solutions, modern web development" />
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
                <Globe className="h-20 w-20" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Website & Application Development
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
                AI-assisted development for fast, secure, and responsive web solutions that drive business growth
              </p>
              <Link
                to="/contact"
                className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
              >
                <span>Start Your Project</span>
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
                Advanced Development Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our AI-powered development approach delivers exceptional results with modern technologies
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

        {/* Industries */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Industries We Serve
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Custom web solutions tailored to your industry's specific needs and requirements
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <motion.div
                  key={industry}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900">{industry}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Success Stories
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Real results from our web development projects
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {caseStudies.map((study, index) => (
                <motion.div
                  key={study.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-gray-50 rounded-xl p-8"
                >
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    {study.title}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-red-600 mb-2">Challenge:</h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-600 mb-2">Solution:</h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-600 mb-2">Result:</h4>
                      <p className="text-gray-600">{study.result}</p>
                    </div>
                  </div>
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
                Ready to Build Your Digital Presence?
              </h2>
              <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
                Let's create a powerful web solution that drives your business forward
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-olive-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Start Your Project
                </Link>
                <a
                  href="tel:+923353312233"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-olive-700 transition-all duration-300"
                >
                  Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default WebDevelopment;