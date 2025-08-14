import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { name: 'Web Development', path: '/services/web-development' },
    { name: 'Social Media Automation', path: '/services/social-media-automation' },
    { name: 'YouTube SEO', path: '/services/youtube-seo' },
    { name: 'Chatbot Development', path: '/services/chatbot-development' },
    { name: 'Customer Support', path: '/services/customer-support' },
    { name: 'Content Creation', path: '/services/content-creation' },
    { name: 'AI Phone Calls', path: '/services/phone-calls' },
    { name: 'AI Appointments', path: '/services/appointments' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-blur border-b border-gray-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <span className="text-xl font-bold text-green-600">AX AI Ventures</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-black hover:text-green-600 transition-colors ${
                location.pathname === '/' ? 'text-green-600 font-medium' : ''
              }`}
            >
              Home
            </Link>

            <Link
              to="/services"
              className={`text-black hover:text-green-600 transition-colors ${
                location.pathname === '/services' ? 'text-green-600 font-medium' : ''
              }`}
            >
              Services
            </Link>

            <Link
              to="/contact"
              className={`text-black hover:text-green-600 transition-colors ${
                location.pathname === '/contact' ? 'text-green-600 font-medium' : ''
              }`}
            >
              Contact
            </Link>
            
            <Link
              to="/contact"
              className="btn-primary text-white px-6 py-2 rounded-full font-medium"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                className="block px-3 py-2 text-black hover:text-green-600"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              
              <div className="px-3 py-2">
                <Link
                  to="/services"
                  className="block px-3 py-2 text-black hover:text-green-600 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  All Services
                </Link>
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="block pl-4 py-1 text-sm text-gray-600 hover:text-green-600"
                    onClick={() => setIsOpen(false)}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
              
              <Link
                to="/contact"
                className="block px-3 py-2 text-black hover:text-green-600"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              
              <Link
                to="/contact"
                className="block mx-3 mt-4 btn-primary text-white px-6 py-2 rounded-full font-medium text-center"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;