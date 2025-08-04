'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Plane, 
  Globe, 
  Users, 
  MapPin, 
  Heart, 
  Briefcase, 
  Home,
  ArrowRight 
} from 'lucide-react';

const Services = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const services = [
    {
      id: 1,
      icon: GraduationCap,
      title: 'Student Visa',
      shortDesc: 'Study abroad programs',
      fullDesc: 'Complete assistance for student visa applications including documentation, interview preparation, and post-arrival support.',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      icon: Globe,
      title: 'Extension Visa',
      shortDesc: 'Extend your stay',
      fullDesc: 'Professional guidance for visa extensions to continue your studies or work in your current destination.',
      color: 'bg-green-500'
    },
    {
      id: 3,
      icon: Users,
      title: 'Visitor Visa',
      shortDesc: 'Visit family & friends',
      fullDesc: 'Comprehensive support for visitor visa applications to meet family and friends abroad.',
      color: 'bg-purple-500'
    },
    {
      id: 4,
      icon: MapPin,
      title: 'Tourist Visa',
      shortDesc: 'Explore the world',
      fullDesc: 'Expert assistance for tourist visa applications to explore your dream destinations worldwide.',
      color: 'bg-orange-500'
    },
    {
      id: 5,
      icon: Heart,
      title: 'Super Visa',
      shortDesc: 'Long-term family visits',
      fullDesc: 'Specialized services for super visa applications allowing extended stays with family members.',
      color: 'bg-pink-500'
    },
    {
      id: 6,
      icon: Briefcase,
      title: 'Work Visa',
      shortDesc: 'Career opportunities',
      fullDesc: 'Complete work visa solutions for professionals seeking international career opportunities.',
      color: 'bg-indigo-500'
    },
    {
      id: 7,
      icon: Home,
      title: 'Permanent Visa',
      shortDesc: 'Make it your home',
      fullDesc: 'Comprehensive permanent residency services to help you settle permanently in your chosen country.',
      color: 'bg-red-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive visa and immigration services to help you achieve your international dreams
          </p>
        </motion.div>

        {/* Services Carousel */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex space-x-6"
            animate={{ x: hoveredCard ? 0 : '-100%' }}
            transition={{ 
              duration: hoveredCard ? 0 : 30,
              ease: hoveredCard ? 'easeOut' : 'linear',
              repeat: hoveredCard ? 0 : Infinity
            }}
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Duplicate services for seamless loop */}
            {[...services, ...services].map((service, index) => {
              const Icon = service.icon;
              const isHovered = hoveredCard !== null && (index % services.length) === hoveredCard;
              
              return (
                <motion.div
                  key={`${service.id}-${index}`}
                  className={`flex-shrink-0 w-80 h-96 rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                    isHovered ? 'transform scale-105 z-10' : ''
                  }`}
                  onMouseEnter={() => setHoveredCard(index % services.length)}
                  whileHover={{ y: -10 }}
                >
                  <div className={`h-full p-8 text-white relative ${service.color}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/40" />
                    
                    <div className="relative z-10 h-full flex flex-col">
                      <div className="mb-6">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                          <Icon className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold font-poppins mb-2">
                          {service.title}
                        </h3>
                        <p className="text-white/80">
                          {service.shortDesc}
                        </p>
                      </div>

                      <motion.div
                        className="flex-1"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ 
                          opacity: isHovered ? 1 : 0, 
                          height: isHovered ? 'auto' : 0 
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-white/90 mb-6 leading-relaxed">
                          {service.fullDesc}
                        </p>
                        
                        <button className="inline-flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-200">
                          <span>Learn More</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button 
            className="inline-flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>Get Free Consultation</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

// Add missing import
import { GraduationCap } from 'lucide-react';

export default Services;