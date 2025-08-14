import React from 'react';
import Hero from '../components/home/Hero';
import AllServicesGrid from '../components/home/AllServicesGrid';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import Stats from '../components/home/Stats';
import CTA from '../components/home/CTA';
import { Helmet } from 'react-helmet-async';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>AX AI Ventures | AI Consultancy & Automation Services Worldwide</title>
        <meta name="description" content="Transform your business with AI-powered solutions for automation, growth, and customer satisfaction. Expert AI consultancy, chatbots, social media automation, and more. Trusted worldwide." />
        <meta name="keywords" content="AI consultancy, AI automation, chatbot development, social media automation, AI customer support, YouTube SEO, AI phone calls, automation services" />
      </Helmet>
      
      <div className="light-green-bg">
        <Hero />
        <AllServicesGrid />
        <WhyChooseUs />
        <Stats />
        <Testimonials />
        <CTA />
      </div>
    </>
  );
};

export default Home;