'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  BookOpen, 
  Mic, 
  Globe, 
  Users, 
  Award, 
  Target,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Coaching = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const coachingPrograms = [
    {
      id: 1,
      icon: BookOpen,
      name: 'IELTS',
      description: 'International English Language Testing System preparation',
      features: ['Speaking Practice', 'Writing Skills', 'Reading Comprehension', 'Listening Tests'],
      duration: '6-8 weeks',
      rating: 4.9,
      color: 'bg-blue-500'
    },
    {
      id: 2,
      icon: Mic,
      name: 'PTE',
      description: 'Pearson Test of English Academic preparation',
      features: ['AI-based Practice', 'Mock Tests', 'Score Prediction', 'Personal Coaching'],
      duration: '4-6 weeks',
      rating: 4.8,
      color: 'bg-green-500'
    },
    {
      id: 3,
      icon: Target,
      name: 'TOEFL',
      description: 'Test of English as a Foreign Language preparation',
      features: ['Academic English', 'Test Strategies', 'Practice Tests', 'Score Improvement'],
      duration: '6-8 weeks',
      rating: 4.7,
      color: 'bg-purple-500'
    },
    {
      id: 4,
      icon: Globe,
      name: 'GRE',
      description: 'Graduate Record Examination preparation',
      features: ['Quantitative Reasoning', 'Verbal Reasoning', 'Analytical Writing', 'Practice Tests'],
      duration: '8-10 weeks',
      rating: 4.8,
      color: 'bg-orange-500'
    },
    {
      id: 5,
      icon: Award,
      name: 'GMAT',
      description: 'Graduate Management Admission Test preparation',
      features: ['Problem Solving', 'Data Sufficiency', 'Critical Reasoning', 'AWA Section'],
      duration: '8-12 weeks',
      rating: 4.9,
      color: 'bg-indigo-500'
    },
    {
      id: 6,
      icon: Users,
      name: 'SAT',
      description: 'Scholastic Assessment Test preparation',
      features: ['Math Section', 'Evidence-Based Reading', 'Writing & Language', 'Essay (Optional)'],
      duration: '6-8 weeks',
      rating: 4.6,
      color: 'bg-pink-500'
    },
    {
      id: 7,
      icon: CheckCircle,
      name: 'CELPIP',
      description: 'Canadian English Language Proficiency Index Program',
      features: ['Canadian Focus', 'Computer-based', 'Practical English', 'Immigration Ready'],
      duration: '4-6 weeks',
      rating: 4.7,
      color: 'bg-red-500'
    },
    {
      id: 8,
      icon: Star,
      name: 'DUOLINGO',
      description: 'Duolingo English Test preparation',
      features: ['Quick Results', 'Adaptive Test', 'Online Format', 'Affordable Option'],
      duration: '2-4 weeks',
      rating: 4.5,
      color: 'bg-yellow-500'
    },
    {
      id: 9,
      icon: Clock,
      name: 'OET',
      description: 'Occupational English Test for healthcare professionals',
      features: ['Healthcare Focus', 'Professional Context', 'Industry Specific', 'Career Oriented'],
      duration: '6-8 weeks',
      rating: 4.8,
      color: 'bg-teal-500'
    },
    {
      id: 10,
      icon: BookOpen,
      name: 'CAE',
      description: 'Cambridge Advanced English Certificate preparation',
      features: ['Advanced Level', 'Academic English', 'Professional Recognition', 'Lifetime Validity'],
      duration: '8-10 weeks',
      rating: 4.7,
      color: 'bg-cyan-500'
    },
    {
      id: 11,
      icon: Globe,
      name: 'CPE',
      description: 'Cambridge Proficiency English preparation',
      features: ['Highest Level', 'Native-like Fluency', 'University Recognition', 'Professional Excellence'],
      duration: '10-12 weeks',
      rating: 4.9,
      color: 'bg-violet-500'
    }
  ];

  const itemsPerPage = 3;
  const totalPages = Math.ceil(coachingPrograms.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const getCurrentItems = () => {
    const startIndex = currentIndex * itemsPerPage;
    return coachingPrograms.slice(startIndex, startIndex + itemsPerPage);
  };

  return (
    <section id="coaching" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-4">
            Test Preparation Coaching
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert coaching programs to help you achieve your target scores in international standardized tests
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Cards Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mb-12"
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            {getCurrentItems().map((program, index) => {
              const Icon = program.icon;
              return (
                <motion.div
                  key={program.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className={`h-32 ${program.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/10" />
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-300 fill-current" />
                        <span className="text-white text-sm font-semibold">{program.rating}</span>
                      </div>
                    </div>
                    <div className="h-full flex items-center justify-center">
                      <Icon className="h-16 w-16 text-white" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-2">
                      {program.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {program.description}
                    </p>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-gray-700">Key Features</span>
                        <span className="text-sm text-gray-500">{program.duration}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {program.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2">
                      <span>Enroll Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </button> */}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center space-x-4">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 transition-all duration-200"
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Page Indicators */}
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    currentIndex === index ? 'bg-red-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 transition-all duration-200"
              disabled={currentIndex === totalPages - 1}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-4">
              Ready to Start Your Test Preparation?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Get personalized coaching, practice materials, and expert guidance to achieve your target scores
            </p>
            <button 
              className="inline-flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Book Free Assessment</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Coaching;