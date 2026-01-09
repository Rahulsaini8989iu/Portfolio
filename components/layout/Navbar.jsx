'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-xl text-white font-bold">
            <Link href="/">R@HUL</Link>
          </div>
          
          {/* Desktop Menu - Hidden on mobile */}
          <div className="hidden md:flex text-gray-300 items-center space-x-8">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <Link  href="/about" className="hover:text-white transition">About</Link>
            <Link href="/projects" className="hover:text-white transition">Projects</Link>
            <Link href="/tasks" className="hover:text-white transition">Tasks</Link>
            
            {/* Contact Button */}
            <Link 
              href="/contact" 
              className="border-2 border-gray-400 text-white px-5 py-1 rounded-full hover:border-white hover:bg-gray-800 transition"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800 animate-slideDown">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-gray-300 hover:text-white py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className="text-gray-300 hover:text-white py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/projects" 
                className="text-gray-300 hover:text-white py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Projects
              </Link>
              <Link 
                href="/tasks" 
                className="text-gray-300 hover:text-white py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Tasks
              </Link>
              <Link 
                href="/contact" 
                className="border-2 border-gray-400 text-white px-5 py-2 rounded-full text-center hover:border-white hover:bg-gray-800 mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}