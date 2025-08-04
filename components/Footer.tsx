'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ArrowUp,
} from 'lucide-react';
import styled, { keyframes } from 'styled-components';

// Scrolling Animation
const scrollLeft = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const Wrapper = styled.div`
  width: 100%;
  overflow: hidden;
  background-color: #1a1a2e;
  height: 160px;
  display: flex;
  align-items: center;
`;

const ScrollingText = styled.div`
  display: flex;
  white-space: nowrap;
  font-size: 10vw;
  color: white;
  animation: ${scrollLeft} 190s linear infinite;
  width: max-content;
`;

const Content = styled.div`
  padding-right: 2rem;
  user-select: none;
`;

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const text = 'Hytech Education \u00A0';

  return (
    <footer className="bg-black text-white pt-0">
      {/* Scrolling Banner */}
      <Wrapper>
        <ScrollingText>
          <Content>{text.repeat(10)}</Content>
          <Content>{text.repeat(10)}</Content>
        </ScrollingText>
      </Wrapper>

      {/* Main Content */}
      <div className="py-10 w-full max-w-none">
        <div className="flex flex-col items-center w-full">
          {/* Scroll to Top Button */}

          {/* Branding + Social */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2 text-white">Hytech Education</h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-sm sm:text-base">
              Your trusted partner for international education. We provide comprehensive visa consulting and coaching services to help students achieve their global education dreams.
            </p>
            <div className="flex justify-center space-x-5 mt-4 text-gray-400 text-lg">
              <Facebook className="hover:text-blue-600 transition cursor-pointer" />
              <Twitter className="hover:text-blue-400 transition cursor-pointer" />
              <Instagram className="hover:text-pink-500 transition cursor-pointer" />
              <Linkedin className="hover:text-blue-700 transition cursor-pointer" />
              <Youtube className="hover:text-red-600 transition cursor-pointer" />
            </div>
          </div>

          {/* Newsletter */}
          <div className="mt-10 w-full max-w-xl">
            <h3 className="text-lg font-semibold text-center mb-2">Stay Updated</h3>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-md text-black focus:outline-none"
              />
              <button
                type="submit"
                className="bg-red-500 text-white px-5 py-2 rounded-md hover:bg-red-600 transition"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Link Sections */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center w-full px-4 md:px-10">
            <div>
              <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
              <ul className="text-gray-400 space-y-1">
                <li><a href="#home" className="hover:text-white">Home</a></li>
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#coaching" className="hover:text-white">Coaching</a></li>
                <li><a href="#countries" className="hover:text-white">Countries</a></li>
                <li><a href="#gallery" className="hover:text-white">Gallery</a></li>
                <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Our Services</h3>
              <ul className="text-gray-400 space-y-1">
                <li>Student Visa</li>
                <li>Extension Visa</li>
                <li>Visitor Visa</li>
                <li>Tourist Visa</li>
                <li>Super Visa</li>
                <li>Work Visa</li>
                <li>Permanent Visa</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Contact</h3>
              <div className="text-gray-400 space-y-2 text-sm">
                <p className="flex items-center justify-center">
                  <MapPin className="mr-2 h-5 w-5 text-red-500" />
                  123 Education Street, Business District, City 12345
                </p>
                <p className="flex items-center justify-center">
                  <Phone className="mr-2 h-5 w-5 text-red-500" />
                  +1 (555) 123-4567
                </p>
                <p className="flex items-center justify-center">
                  <Mail className="mr-2 h-5 w-5 text-red-500" />
                  info@hytecheducation.com
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="mt-10 text-center text-gray-500 text-sm w-full px-2">
            <p>© 2024 Hytech Education. All rights reserved.</p>
            <div className="flex justify-center space-x-4 mt-2">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Bar */}
      <div className="h-1 bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500 w-full" />
    </footer>
  );
};

export default Footer;
