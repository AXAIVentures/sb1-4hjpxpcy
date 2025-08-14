import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const services = [
    { name: 'Web Development', path: '/services/web-development' },
    { name: 'Social Media Automation', path: '/services/social-media-automation' },
    { name: 'YouTube SEO', path: '/services/youtube-seo' },
    { name: 'Content Creation', path: '/services/content-creation' },
    { name: 'AI Phone Calls', path: '/services/phone-calls' },
    { name: 'AI Appointments', path: '/services/appointments' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <span className="text-xl font-bold">AX AI Ventures</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Transform your business with AI-powered solutions for automation, growth, and customer satisfaction. 
              Trusted by businesses worldwide.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/axaiventures"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-olive-400 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com/company/ax-ai-ventures"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-olive-400 transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-gray-300 hover:text-olive-400 transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-olive-400" />
                <a
                  href="mailto:customersupport@axaiv.com"
                  className="text-gray-300 hover:text-olive-400 transition-colors text-sm"
                >
                  customersupport@axaiv.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-olive-400" />
                <a
                  href="tel:+923353312233"
                  className="text-gray-300 hover:text-olive-400 transition-colors text-sm"
                >
                  +92 335 331 2233
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 AX AI Ventures. All rights reserved. Transforming businesses with AI worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;