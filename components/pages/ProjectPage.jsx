'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Car Rental Platform",
    slug: "car-rental",
    desc: "Premium car booking web app with authentication & payments.",
    image: "/projects/car/car-main.png"
  },
  {
    title: "E-commerce Store",
    slug: "ecommerce",
    desc: "Complete shopping platform with cart, wishlist & checkout.",
    image: "/projects/ecom/go-main.png"
  },
  {
    title: "Movie Booking App",
    slug: "movie-booking",
    desc: "Cinema ticket booking with seat selection.",
    image: "/projects/movie/movie-main.png"
  },
  {
    title: "Book Library System",
    slug: "book-library",
    desc: "Digital book browsing & reading platform.",
    image: "/projects/book/book-main.png"
  }
];

export default function Projectpage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white pt-24 pb-20">

      <div className="max-w-7xl mx-auto px-6">

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-5xl font-bold text-center mb-16"
        >
          My Featured Projects
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <Link href={`/projectdetailing?project=${p.slug}`}>
                <div className="group bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-orange-500 transition duration-500 shadow-lg hover:shadow-orange-500/20">

                  <div className="overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                    />
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-semibold mb-2 group-hover:text-orange-400">
                      {p.title}
                    </h2>

                    <p className="text-gray-400 text-sm">
                      {p.desc}
                    </p>
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  );
}
