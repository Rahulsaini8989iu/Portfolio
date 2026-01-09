'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: 'Car Rental Website',
    description: 'Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.',
    tech: ['React', 'Next.js', 'Tailwind CSS'],
    liveLink: 'https://car-rental-gules-chi.vercel.app/',
    detailPage: '/projects/car-rental',
    imagePlaceholder: '🚗'
  },
  {
    id: 2,
    title: 'E-commerce Website',
    description: 'A modern online shopping platform with cart functionality and smooth user experience.',
    tech: ['React', 'Node.js', 'MongoDB'],
    liveLink: 'https://go-cart-beta-khaki.vercel.app/',
    detailPage: '/projects/ecommerce',
    imagePlaceholder: '🛒'
  },
  {
    id: 3,
    title: 'Movie Booking Website',
    description: 'A movie ticket booking platform showing latest films with showtimes and booking functionality.',
    tech: ['React', 'Next.js', 'CSS3'],
    liveLink: 'https://quick-show-app-jet.vercel.app/',
    detailPage: '/projects/movie-booking',
    imagePlaceholder: '🎬'
  }
];

export default function Projects() {
  return (
    <section className="py-16 md:py-20 bg-neutral-950  text-white" id="projects">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real-world applications I've built using modern web technologies
          </p>
        </motion.div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-all duration-300 hover:scale-[1.02]"
            >
              
              {/* Project Image/Preview Section */}
              <Link href={project.detailPage}>
                <div className="h-48 md:h-64 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center cursor-pointer group relative overflow-hidden">
                  
                  {/* Placeholder for actual project screenshot */}
                  <div className="text-6xl transition-transform group-hover:scale-110">
                    {project.imagePlaceholder}
                  </div>
                  
                  {/* Overlay for "View Details" */}
                  <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium text-lg">View Details →</span>
                  </div>
                  
                </div>
              </Link>
              
              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-gray-800 text-xs rounded-full border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Link href={project.detailPage}>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-5 rounded-full text-sm transition duration-300">
                      Project Details
                    </button>
                  </Link>
                  
                  <a 
                    href={project.liveLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="border border-gray-700 hover:border-white text-white font-medium py-2 px-5 rounded-full text-sm transition duration-300 inline-flex items-center"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/projects">
            <button className="border border-gray-700 hover:border-white text-white px-6 py-3 rounded-full transition">
              View All Projects
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}