'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MapPin, 
  GraduationCap, 
  Users, 
  Building, 
  Clock, 
  DollarSign,
  X,
  ArrowRight
} from 'lucide-react';

const Countries = () => {
  const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const countries = [
    {
      id: 1,
      name: 'United States',
      flag: '🇺🇸',
      image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      shortDesc: 'World-class education system',
      details: {
        universities: '4,000+ Universities',
        students: '1M+ International Students',
        workRights: 'OPT & CPT Available',
        cost: '$20,000 - $70,000/year',
        duration: '2-4 Years',
        requirements: 'TOEFL/IELTS, SAT/GRE/GMAT',
        topCities: ['New York', 'Los Angeles', 'Boston', 'San Francisco'],
        benefits: [
          'World-renowned universities',
          'Diverse academic programs',
          'Research opportunities',
          'Post-study work options',
          'Cultural diversity'
        ]
      }
    },
    {
      id: 2,
      name: 'United Kingdom',
      flag: '🇬🇧',
      image: 'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      shortDesc: 'Historic excellence in education',
      details: {
        universities: '130+ Universities',
        students: '500K+ International Students',
        workRights: 'Graduate Route Visa',
        cost: '£15,000 - £40,000/year',
        duration: '1-3 Years',
        requirements: 'IELTS/TOEFL, GMAT/GRE',
        topCities: ['London', 'Manchester', 'Edinburgh', 'Birmingham'],
        benefits: [
          'Shorter course duration',
          'Rich cultural heritage',
          'Gateway to Europe',
          'Strong alumni networks',
          'Research excellence'
        ]
      }
    },
    {
      id: 3,
      name: 'Canada',
      flag: '🇨🇦',
      image: 'https://images.pexels.com/photos/1680247/pexels-photo-1680247.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      shortDesc: 'Welcoming and affordable',
      details: {
        universities: '100+ Universities',
        students: '800K+ International Students',
        workRights: 'PGWP Available',
        cost: 'CAD $15,000 - $35,000/year',
        duration: '1-4 Years',
        requirements: 'IELTS/TOEFL, GRE/GMAT',
        topCities: ['Toronto', 'Vancouver', 'Montreal', 'Calgary'],
        benefits: [
          'Immigration-friendly policies',
          'High quality of life',
          'Affordable education',
          'Multicultural society',
          'Safe environment'
        ]
      }
    },
    {
      id: 4,
      name: 'Australia',
      flag: '🇦🇺',
      image: 'https://images.pexels.com/photos/995765/pexels-photo-995765.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      shortDesc: 'Innovation and lifestyle',
      details: {
        universities: '40+ Universities',
        students: '700K+ International Students',
        workRights: 'PSW Visa Available',
        cost: 'AUD $20,000 - $45,000/year',
        duration: '1-4 Years',
        requirements: 'IELTS/TOEFL/PTE, GRE/GMAT',
        topCities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth'],
        benefits: [
          'High-quality education',
          'Beautiful landscapes',
          'Work while studying',
          'Pathway to PR',
          'Innovative teaching'
        ]
      }
    },
    {
      id: 5,
      name: 'New Zealand',
      flag: '🇳🇿',
      image: 'https://images.pexels.com/photos/552779/pexels-photo-552779.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      shortDesc: 'Natural beauty meets education',
      details: {
        universities: '8+ Universities',
        students: '50K+ International Students',
        workRights: 'Post-Study Work Visa',
        cost: 'NZD $18,000 - $35,000/year',
        duration: '1-4 Years',
        requirements: 'IELTS/TOEFL/PTE',
        topCities: ['Auckland', 'Wellington', 'Christchurch', 'Hamilton'],
        benefits: [
          'Small class sizes',
          'Stunning natural beauty',
          'Safe and peaceful',
          'Practical learning approach',
          'Easy PR pathway'
        ]
      }
    },
    {
      id: 6,
      name: 'Europe',
      flag: '🇪🇺',
      image: 'https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      shortDesc: 'Diverse cultures and opportunities',
      details: {
        universities: '1000+ Universities',
        students: '2M+ International Students',
        workRights: 'Varies by Country',
        cost: '€5,000 - €25,000/year',
        duration: '1-3 Years',
        requirements: 'IELTS/TOEFL, Country Specific',
        topCities: ['Berlin', 'Paris', 'Amsterdam', 'Barcelona'],
        benefits: [
          'Affordable education',
          'Cultural diversity',
          'Travel opportunities',
          'Multiple languages',
          'Rich history'
        ]
      }
    }
  ];

  return (
    <section id="countries" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-4">
            Study Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore top study destinations around the world and find the perfect match for your academic journey
          </p>
        </motion.div>

        {/* Countries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {countries.map((country, index) => (
            <motion.div
              key={country.id}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelectedCountry(country.id)}
              whileHover={{ y: -10 }}
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4 text-4xl">
                    {country.flag}
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold font-poppins mb-1">
                      {country.name}
                    </h3>
                    <p className="text-white/90">
                      {country.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Country Details Modal */}
        <AnimatePresence>
          {selectedCountry && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCountry(null)}
            >
              <motion.div
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const country = countries.find(c => c.id === selectedCountry);
                  if (!country) return null;

                  return (
                    <>
                      {/* Header */}
                      <div className="relative h-64">
                        <img
                          src={country.image}
                          alt={country.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        <button
                          onClick={() => setSelectedCountry(null)}
                          className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                        >
                          <X className="h-6 w-6" />
                        </button>
                        <div className="absolute bottom-6 left-6 text-white">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="text-5xl">{country.flag}</span>
                            <h3 className="text-4xl font-bold font-poppins">
                              {country.name}
                            </h3>
                          </div>
                          <p className="text-xl text-white/90">
                            {country.shortDesc}
                          </p>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8">
                        {/* Quick Stats */}
                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <Building className="h-8 w-8 text-red-500 mx-auto mb-2" />
                            <div className="font-semibold text-gray-900">{country.details.universities}</div>
                            <div className="text-sm text-gray-600">Universities</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <Users className="h-8 w-8 text-red-500 mx-auto mb-2" />
                            <div className="font-semibold text-gray-900">{country.details.students}</div>
                            <div className="text-sm text-gray-600">International Students</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <DollarSign className="h-8 w-8 text-red-500 mx-auto mb-2" />
                            <div className="font-semibold text-gray-900">{country.details.cost}</div>
                            <div className="text-sm text-gray-600">Annual Cost</div>
                          </div>
                        </div>

                        {/* Detailed Information */}
                        <div className="grid md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="text-xl font-bold font-poppins text-gray-900 mb-4">
                              Study Information
                            </h4>
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Duration:</span>
                                <span className="font-semibold">{country.details.duration}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Work Rights:</span>
                                <span className="font-semibold">{country.details.workRights}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Requirements:</span>
                                <span className="font-semibold">{country.details.requirements}</span>
                              </div>
                            </div>

                            <h5 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
                              Top Cities
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {country.details.topCities.map((city, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium"
                                >
                                  {city}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-xl font-bold font-poppins text-gray-900 mb-4">
                              Key Benefits
                            </h4>
                            <div className="space-y-3">
                              {country.details.benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-start space-x-3">
                                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                                  <span className="text-gray-700">{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="mt-8 text-center">
                          <button 
                            className="inline-flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                            onClick={() => {
                              setSelectedCountry(null);
                              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            <span>Start Your Application</span>
                            <ArrowRight className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Countries;