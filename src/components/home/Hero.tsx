import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white hero-pattern overflow-hidden">
      <div className="absolute inset-0 bg-white bg-opacity-10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight"
          >
            Transform Your Business
            <br />
            <span className="text-black opacity-90">with AI</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-black opacity-90 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Smart AI-powered solutions for automation, growth, and customer satisfaction — 
            trusted by businesses worldwide
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={scrollToContact}
              className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 shadow-xl"
            >
              <span>Book a Free Demo</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            
            <Link
              to="/contact"
              className="border-2 border-black text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-black hover:text-white transition-all duration-300 flex items-center space-x-2"
            >
              <span>Contact Us</span>
              <Play className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-black animate-bounce">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-center"
        >
          <div className="w-6 h-10 border-2 border-black rounded-full mx-auto mb-2">
            <div className="w-1 h-3 bg-black rounded-full mx-auto mt-2 animate-pulse"></div>
          </div>
          <p className="text-sm opacity-70">Scroll down</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;