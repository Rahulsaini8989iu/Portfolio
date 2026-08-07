'use client';
import { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiCode, FiExternalLink, FiCpu } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import Link from 'next/link';

export default function AboutPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">

        {/* Top Section - Left Aligned */}
        <div className={`mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h1 className="text-4xl md:text-6xl font-bold mb-2">About Me</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 italic">Full Stack Developer & Problem Solver</p>
        </div>

        {/* Mission Statement Row - Equal Height */}
        <div className="flex flex-col lg:flex-row gap-8 md:gap-16 mb-20">

          {/* Left - Mission Statement (Big Text) */}
          <div className={`lg:w-1/2 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Building digital solutions<br />
              that <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">scale & perform</span>
            </p>
          </div>

          {/* Right - Description */}
          <div className={`lg:w-1/2 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              I specialize in creating robust web applications using modern technologies like React, Node.js, and cloud platforms.
              With expertise in both frontend and backend development, I build scalable solutions that solve real-world problems.
              From responsive UI/UX to efficient server-side architecture, I ensure optimal performance and maintainable code.
            </p>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              {['React.js', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'JavaScript', 'MySQL', 'Express'].map((tech, index) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-full text-sm hover:border-blue-500 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* deploma*/}
        <div className="mt-10 flex flex-col sm:flex-row mb-8 flex-wrap items-center gap-5">

          {/* View Button */}
          <Link
            href="/dep.pdf"
            target="_blank"
            className="group relative flex h-14 w-full sm:w-[220px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 p-[1.5px] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_35px_rgba(59,130,246,0.45)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>

            <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-2xl bg-[#09090B] px-7 text-white transition-all duration-500 group-hover:bg-transparent">
              👁️ <span>View Diploma</span>
            </span>
          </Link>

          {/* Download Button */}
          <a
            href="/dep.pdf"
            download="Rahul_Diploma.pdf"
            className="group relative flex h-14 w-full sm:w-[220px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-600 p-[1.5px] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_35px_rgba(217,70,239,0.45)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>

            <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-2xl bg-[#09090B] px-7 text-white transition-all duration-500 group-hover:bg-transparent">
              ⬇ <span>Download</span>
            </span>
          </a>

        </div>

        {/* Developer Representation Section - Code & Projects */}
        <div className={`flex flex-col lg:flex-row gap-6 lg:gap-8 mb-16 lg:mb-20 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* Left - Code Representation */}
          <div className="w-full lg:w-1/2 min-h-[260px] md:min-h-[320px] bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6 overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <FiCode className="text-green-400 text-lg sm:text-xl" />
              <h3 className="text-lg sm:text-xl font-bold">Code & Architecture</h3>
            </div>

            <div className="space-y-2 font-mono text-xs sm:text-sm overflow-x-auto">
              <div className="flex min-w-max">
                <span className="text-gray-500 w-6 sm:w-8">1</span>
                <span className="text-blue-400">const</span>
                <span className="text-yellow-300"> developer</span>
                <span className="text-gray-300"> = {'{'}</span>
              </div>

              <div className="flex min-w-max">
                <span className="text-gray-500 w-6 sm:w-8">2</span>
                <span className="ml-3 sm:ml-4 text-green-400">skills:</span>
                <span className="text-gray-300"> [</span>
                <span className="text-purple-300">'React'</span>
                <span className="text-gray-300">, </span>
                <span className="text-purple-300">'Node.js'</span>
                <span className="text-gray-300">, ...],</span>
              </div>

              <div className="flex min-w-max">
                <span className="text-gray-500 w-6 sm:w-8">3</span>
                <span className="ml-3 sm:ml-4 text-green-400">projects:</span>
                <span className="text-gray-300"> 5+,</span>
              </div>

              <div className="flex min-w-max">
                <span className="text-gray-500 w-6 sm:w-8">4</span>
                <span className="ml-3 sm:ml-4 text-green-400">experience:</span>
                <span className="text-gray-300"> '0+ years'</span>
              </div>

              <div className="flex min-w-max">
                <span className="text-gray-500 w-6 sm:w-8">5</span>
                <span className="text-gray-300">{'}'};</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
              <FiCpu className="animate-pulse" />
              <span>Always learning, always building</span>
            </div>
          </div>

          {/* Right - Projects/Contributions */}
          <div className="w-full lg:w-1/2 min-h-[260px] md:min-h-[320px] bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-4 sm:p-6 flex flex-col justify-between">

            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Key Projects</h3>

              <ul className="space-y-3 text-sm sm:text-base">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full shrink-0"></div>
                  <span>E-commerce Platform (Full Stack)</span>
                </li>

                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"></div>
                  <span>Real-time Analytics Dashboard</span>
                </li>

                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full shrink-0"></div>
                  <span>Portfolio Builder SaaS</span>
                </li>

                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full shrink-0"></div>
                  <span>Open Source Contributions</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t mt-2 border-gray-800 text-xs sm:text-sm text-gray-400 leading-relaxed">
              <p className="flex flex-wrap gap-x-4 gap-y-2">
                <span><span className="text-green-400">✓</span> 100% Code Quality</span>
                <span><span className="text-blue-400">✓</span> Scalable Architecture</span>
                <span><span className="text-purple-400">✓</span> Best Practices</span>
              </p>
            </div>

          </div>
        </div>

        {/* Connect Section */}
        <div className={`mb-12 transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Connect & Collaborate</h2>

          {/* Social Links - Professional */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                name: 'GitHub',
                icon: <FiGithub />,
                url: 'https://github.com',
                desc: 'Code repositories',
                color: 'hover:border-gray-300 hover:bg-gray-900'
              },
              {
                name: 'LinkedIn',
                icon: <FiLinkedin />,
                url: 'https://linkedin.com',
                desc: 'Professional network',
                color: 'hover:border-blue-600 hover:bg-blue-900/20'
              },
              {
                name: 'LeetCode',
                icon: <SiLeetcode />,
                url: 'https://leetcode.com',
                desc: 'Problem solving',
                color: 'hover:border-yellow-500 hover:bg-yellow-900/20'
              },
              {
                name: 'Twitter',
                icon: <FiTwitter />,
                url: 'https://twitter.com',
                desc: 'Tech thoughts',
                color: 'hover:border-sky-500 hover:bg-sky-900/20'
              }
            ].map((social, index) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-6 border border-gray-800 rounded-xl ${social.color} transition-all duration-300 transform hover:-translate-y-1 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                style={{ transitionDelay: `${1000 + index * 200}ms` }}
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-3xl">{social.icon}</span>
                  <FiExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-lg font-semibold mb-1">{social.name}</h3>
                <p className="text-sm text-gray-400">{social.desc}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Developer Stats */}
        <div className={`flex flex-col md:flex-row justify-between items-center py-8 border-t border-gray-800 transition-all duration-1000 delay-1100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">5+</div>
              <div className="text-gray-400 text-sm mt-1">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">0+</div>
              <div className="text-gray-400 text-sm mt-1">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">50K+</div>
              <div className="text-gray-400 text-sm mt-1">Lines of Code</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">100%</div>
              <div className="text-gray-400 text-sm mt-1">Client Satisfaction</div>
            </div>
          </div>

        </div>

      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className={`absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-900/10 to-purple-900/10 rounded-full ${isLoaded ? 'animate-pulse' : ''}`}></div>
        <div className={`absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-l from-gray-900/10 to-black/10 rounded-full ${isLoaded ? 'animate-pulse delay-1000' : ''}`}></div>
      </div>
    </div>
  );
}