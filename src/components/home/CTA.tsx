import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden" id="contact-form">
      <div className="absolute inset-0 hero-pattern"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-8">
            <Sparkles className="h-16 w-16 text-black animate-pulse" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-6">
            Start Automating Today
          </h2>
          
          <p className="text-xl md:text-2xl text-black opacity-90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of businesses worldwide who trust AX AI Ventures to transform their operations with cutting-edge AI solutions
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/contact"
              className="bg-green-600 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 shadow-xl"
            >
              <span>Get Started Now</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            
            <a
              href="tel:+923353312233"
              className="border-2 border-black text-black px-10 py-4 rounded-full font-semibold text-lg hover:bg-black hover:text-white transition-all duration-300"
            >
              Call +92 335 331 2233
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;