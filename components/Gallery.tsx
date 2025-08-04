'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Gallery = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const galleryData = {
    USA: {
      images: [
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Himanshu-Panchal-USA-F1-Visa-12.07.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Megha-Dholadiya-USA-F1-Visa-26.06.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Mayur-Malvi-USA-F1-Visa-28.04.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Harsh-Patel-USA-F1-Visa-29.08.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Akash-Lad-USA-F1-Visa-28.04.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Aryan-Vaidhya-USA-F1-Visa-20.04.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Ayushi-Prajapati-USA-F1-Visa-22.08.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/devarsh-patel-usa-visa_final-copy.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Dhairya-Dholakia-USA-F1-Visa-27.04.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Harsh-Goswami-USA-F1-Visa-20.04.jpg',
      ],
      direction: 'right-to-left',
    },
    UK: {
      images: [
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Janki-Gohel-UK-Student-Dependent-Visa-Post.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Navidraza-Vohra-02.08.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Mayra-Gohel-UK-Child-Dependent-Visa-Post.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Kavita-Arora-Visitor-Visa-08.12.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Karan-Prajapati-Dependent-Visa-13.10.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Yashavi-Vyas-Visitor-17.06-768x768.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/WhatsApp-Image-2024-12-23-at-12.45.07-PM.jpeg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/WhatsApp-Image-2024-12-23-at-12.45.06-PM-2.jpeg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/WhatsApp-Image-2024-12-23-at-12.45.05-PM.jpeg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Sejalben-Prajapati-Visitor-Visa-30.11.jpg',
      ],
      direction: 'left-to-right',
    },
    Canada: {
      images: [
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Fenil-Patel-Student-Visa-09.09.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Dipesh-Patel-Student-Visa-11.05.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Jay-Patel-Student-Visa02.11.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Harshit-Nayak-student-visa-22.06.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Harshit-Kamani-Student-Visa-23.08.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Harsh-Patel-Student-Visa-25.08.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Manishbhai-Chaudhary-Student-Visa-24.05.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Kumkum-Makasana-student-visa.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Krutiben-Patel-Student-Visa-25.05.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Nil-Patel-student-visa.jpg',
      ],
      direction: 'right-to-left',
    },
    Australia: {
      images: [
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Pranaliben-Kansara-Visitor-visa.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/WhatsApp-Image-2024-12-23-at-12.45.05-PM-1.jpeg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Vidhi-Kansara-Visitor-visa.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Rushil-Kansara-Visitor-visa.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Saurav-Chaudhari-22.07.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Kavita-Sureshbhai-Vekaria-visitor-visa.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Bhoomi-Kuldeep-Patel.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Prince-Patel-Student-Visa-15.05.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Pranjal-Pancholi-Student-Visa-03.10.jpg',
        'https://www.hytecheducation.org/wp-content/uploads/2025/04/Kuldeep-Patel.jpg',
      ],
      direction: 'left-to-right',
    },
  };

  const GalleryRow = ({ country, images, direction }: { country: string; images: string[]; direction: string }) => {
    return (
      <div className="mb-12">
        <motion.h3
          className="text-2xl font-bold font-poppins text-gray-900 mb-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {country}
        </motion.h3>

        <div className="relative overflow-hidden group">
  <motion.div
    className={`flex space-x-6 pause-on-hover ${
      direction === 'right-to-left' ? 'animate-scroll-left' : 'animate-scroll-right'
    }`}
    style={{ width: 'calc(200% + 24px)' }}
  >
    {[...images, ...images].map((image, index) => (
      <motion.div
        key={`${country}-${index}`}
        className="w-80 h-60 rounded-2xl overflow-hidden shadow-lg transition-shadow duration-300 flex-shrink-0"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: index * 0.05 }}
        whileHover={{ scale: 1.02, y: -6 }}
      >
        <img
          src={image}
          alt={`${country} ${index + 1}`}
          onClick={() => setPreviewImage(image)}
          className="w-full h-full object-cover cursor-pointer transition-transform duration-500"
        />
      </motion.div>
    ))}
  </motion.div>
</div>

      </div>
    );
  };

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-4">
            Student Life Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the vibrant student life and beautiful campuses across our partner destinations
          </p>
        </motion.div>

        <div className="space-y-16">
          {Object.entries(galleryData).map(([country, data]) => (
            <GalleryRow
              key={country}
              country={country}
              images={data.images}
              direction={data.direction}
            />
          ))}
        </div>

        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold font-poppins mb-4">Ready to Start Your Journey?</h3>
            <p className="text-xl mb-6 opacity-90">
              Join thousands of students who have successfully achieved their international education dreams
            </p>
            <button
              className="inline-flex items-center space-x-2 bg-white text-red-500 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              onClick={() =>
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span>Get Started Today</span>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <button
            onClick={() => setPreviewImage(null)}
            className="absolute top-5 right-5 text-white text-4xl font-bold hover:text-red-500 transition duration-300 z-50"
          >
            &times;
          </button>
          <img
            src={previewImage}
            alt="Preview"
            className="max-w-5xl max-h-[85vh] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
