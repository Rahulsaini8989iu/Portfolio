'use client';
import { motion } from 'framer-motion';
import ResumeDownload from '@/components/ResumeDownload'; // ADD THIS IMPORT
import Link from 'next/link';

export default function About() {
    return (
        <section className="min-h-screen bg-neutral-950  text-white flex items-center py-12 md:py-16">
            <div className="max-w-6xl mx-auto px-4 md:px-8 w-full">

                {/* Main Container */}
                <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12">

                    {/* Left Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 order-2 lg:order-1"
                    >
                        {/* Section Label */}
                        <div className="mb-8">
                            <span className="text-orange-500 text-sm font-medium tracking-wider">
                                ABOUT ME
                            </span>
                            <div className="h-0.5 w-12 bg-orange-500 mt-2"></div>
                        </div>

                        {/* Main Heading */}
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                            Full Stack Developer
                        </h2>

                        {/* About Description */}
                        <div className="space-y-4 mb-8">
                            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                                Hi, I'm Rahul - a self-motivated Full Stack Developer passionate about
                                web technologies. After completing 12th grade, I've immersed myself in
                                learning modern development through online courses and practical projects.
                            </p>

                            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                                Skilled in React, Next.js, Node.js, and MongoDB, I enjoy building
                                functional applications that solve real problems with elegant code.
                            </p>

                            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                                As an enthusiastic beginner, I'm excited to contribute, learn, and grow
                                in the tech industry through meaningful work and collaboration.
                            </p>    
                        </div>

                        {/* Two Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}

                                className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-full text-sm md:text-base transition duration-300"
                            >
                               <Link href="/about" >More About Me </Link>
                            </motion.button>

                            {/* RESUME DOWNLOAD BUTTON - UPDATED */}
                            <ResumeDownload>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="border border-gray-700 hover:border-white text-white font-medium py-3 px-6 rounded-full text-sm md:text-base transition duration-300"
                                >
                                    Download Resume
                                </motion.div>
                            </ResumeDownload>
                        </div>

                      
                        

                    </motion.div>

                    {/* Right Image Section - Square Design */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 order-1 lg:order-2 mb-10 lg:mb-0"
                    >
                        <div className="relative max-w-md mx-auto">

                            {/* Square Image Container */}
                            <div className="relative w-full h-[400px] md:h-[500px]">

                               

                                {/* Main Image Frame - Square */}
                                <div className="absolute inset-4 md:inset-6 border border-gray-700 overflow-hidden bg-gradient-to-br from-gray-900 to-black">

                                    {/* Image Content - UPDATED WITH PROPER CONTENT */}
                                    <div className="h-full flex flex-col items-center justify-center p-6 md:p-8">
                                        {/* Profile Image/Icon */}
                                        <motion.div
                                            animate={{ y: [0, -8, 0] }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                            className="mb-6"
                                        >
                                            <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center">
                                                <div className="text-5xl md:text-6xl">👨‍💻</div>
                                            </div>
                                        </motion.div>
                                        
                                       
                                        
                                      
                                    </div>

                                </div>

                                {/* Corner Elements - Square */}
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute -top-3 -left-3 w-10 h-10 bg-gray-900 border border-gray-800 flex items-center justify-center"
                                >
                                    <span className="text-orange-500">⚡</span>
                                </motion.div>

                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                    className="absolute -bottom-3 -right-3 w-10 h-10 bg-gray-900 border border-gray-800 flex items-center justify-center"
                                >
                                    <span className="text-blue-500">🚀</span>
                                </motion.div>

                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                                    className="absolute -top-3 -right-3 w-8 h-8 bg-gray-900 border border-gray-800 flex items-center justify-center"
                                >
                                    <span className="text-green-500">💻</span>
                                </motion.div>

                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                                    className="absolute -bottom-3 -left-3 w-8 h-8 bg-gray-900 border border-gray-800 flex items-center justify-center"
                                >
                                    <span className="text-purple-500">🎨</span>
                                </motion.div>

                            </div>

                        </div>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}