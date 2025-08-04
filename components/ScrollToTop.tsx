'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react'; // Or use any up arrow icon you like

const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Show button if user scrolls down 100px or if hovering over page
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show button when page is hovered
  useEffect(() => {
    const handleMouseEnter = () => setHovering(true);
    const handleMouseLeave = () => setHovering(false);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Visible if scrolled down or page hovered
  const isVisible = visible || hovering;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`
        fixed bottom-8 right-8 z-50 flex items-center justify-center
        w-12 h-12 rounded-full bg-red-500 text-white
        shadow-lg transition-opacity duration-300
        ${isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        hover:bg-red-600
      `}
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
};

export default ScrollToTop;
