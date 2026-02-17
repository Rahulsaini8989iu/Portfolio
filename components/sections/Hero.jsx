'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Tech Topics for Marquee
  const techTopics = [
    'Authentication & Authorization',
    'RESTful API Development',
    'Database Design',
    'State Management',
    'Server-Side Rendering',
    'Performance Optimization',
    'Cloud Deployment',
    'Security Implementation'
  ];
  const duplicatedTopics = [...techTopics, ...techTopics];

  return (
    <section className="min-h-screen bg-neutral-950 text-white overflow-hidden relative pt-24 pb-12">

      {/* Welcome Screen */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
          >
            <motion.h1
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold px-4 text-center"
            >
              Welcome Rahul Portfolio
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Container */}
      <div className="container mx-auto h-full flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Left Side - Rahul Name (Desktop: Vertical, Mobile: Hidden) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="hidden lg:block w-1/5 xl:w-1/4 mt-12"
        >
          <div className="transform -rotate-90 origin-left translate-y-24">
            <h1 className="text-6xl xl:text-7xl 2xl:text-8xl font-bold tracking-wider text-gray-800">
              RAHUL
            </h1>
          </div>
        </motion.div>

        {/* Mobile Name (Top Center) */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="lg:hidden w-full text-center mt-0 mb-12"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">RAHUL</h1>
          <div className="h-1 w-16 sm:w-20 bg-orange-500 mx-auto mt-4"></div>
        </motion.div>

        {/* Center Content */}
        <div className="w-full lg:w-3/4 xl:w-2/3 flex flex-col items-center lg:items-start text-center lg:text-left px-2 sm:px-0 mt-2 lg:mt-0">
          
          {/* Main Title - Responsive Font Sizes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 1 }}
            className="mb-8 sm:mb-10 md:mb-12 w-full mt-2"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
              Full Stack
            </h2>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-4 sm:mb-6">
              Developer
            </h2>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mt-4 sm:mt-6">
              Turning <span className="text-orange-500 font-semibold">Ideas</span> into <span className="text-orange-500 font-semibold">Code</span>
            </p>
          </motion.div>

          {/* Description - Responsive Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="max-w-3xl mb-8 sm:mb-10 md:mb-12"
          >
            <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed">
              Building modern web applications with cutting-edge technologies. 
              Specializing in React, Next.js, and scalable backend solutions.
            </p>
          </motion.div>

          {/* Button - Responsive Sizing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.7, duration: 0.8 }}
            className="mb-12 sm:mb-14 md:mb-16"
          >
              
            <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 sm:py-4 px-8 sm:px-10 rounded-full text-base sm:text-lg md:text-xl transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto">
             <Link href="/project"> Explore My Work → </Link>
            </button>
           
          </motion.div>

          {/* Tech Topics Marquee - Responsive */}
          <div className="w-full overflow-hidden mt-4 sm:mt-6 md:mt-8 mb-8">
            <div className="relative">
              {/* Gradient Overlays for Better Readability */}
              <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-16 md:w-24 bg-gradient-to-r from-black to-transparent z-10"></div>
              <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-16 md:w-24 bg-gradient-to-l from-black to-transparent z-10"></div>
              
              <motion.div
                animate={{ x: ['0%', '-100%'] }}
                transition={{ 
                  x: {
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear"
                  }
                }}
                className="flex gap-6 sm:gap-8"
              >
                {duplicatedTopics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 sm:gap-4 whitespace-nowrap"
                  >
                    <span className="text-orange-400/80 text-sm sm:text-base md:text-lg font-medium">
                      {topic}
                    </span>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500 rounded-full"></div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

        </div>

      </div>

      {/* Scroll Indicator - Responsive */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-0 right-0 text-center mb-8"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="inline-block"
        >
          <div className="w-4 h-6 sm:w-5 sm:h-8 border border-gray-700 rounded-full flex justify-center">
            <div className="w-1 h-1.5 sm:w-1 sm:h-2 bg-gray-600 rounded-full mt-1.5 sm:mt-2"></div>
          </div>
          <p className="text-gray-500 text-xs mt-1 sm:mt-2">Scroll</p>
        </motion.div>
      </motion.div>

    </section>
  );
}