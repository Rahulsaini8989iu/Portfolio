'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: 'Car Rental Website',
    slug: 'car-rental',
    image: '/projects/car/car-main.png',
    liveLink: 'https://car-rental-gules-chi.vercel.app/'
  },
  {
    id: 2,
    title: 'E-commerce Website',
    slug: 'ecommerce',
    image: '/projects/ecom/go-main.png',
    liveLink: 'https://go-cart-beta-khaki.vercel.app/'
  },
  {
    id: 3,
    title: 'Movie Booking Website',
    slug: 'movie-booking',
    image: '/projects/movie/movie-main.png',
    liveLink: 'https://quick-show-app-jet.vercel.app/'
  },
  {
    id: 4,
    title: 'Book Library Website',
    slug: 'book-library',
    image: '/projects/book/book-main.png',
    liveLink: 'https://my-bookshop.vercel.app/'
  }
];

export default function Projects() {
  return (
    <section className="py-16 md:py-20 bg-neutral-950 text-white">
      <div className="max-w-5xl mx-auto px-4 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My Work
          </h2>
          <p className="text-gray-400">
            Click on any project to see details
          </p>
        </motion.div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* 🔥 UPDATED LINK */}
              <Link href={`/projectdetailing?project=${project.slug}`}>
                <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-500 transition cursor-pointer group">

                  {/* IMAGE */}
                  <div className="h-48 md:h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  </div>

                  {/* TITLE */}
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold group-hover:text-orange-400">
                      {project.title}
                    </h3>
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Show All Button */}
        <div className="text-center mt-12">
          <Link href="/project">
            <button className="border border-gray-700 hover:border-orange-500 px-6 py-3 rounded-full">
              Show All Projects →
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}
