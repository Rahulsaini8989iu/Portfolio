'use client';
export const dynamic = "force-dynamic";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const projectsData = {
  "car-rental": {
    title: "Car Rental Platform",
    description:
      "A premium car rental platform allowing users to browse vehicles, check availability, compare prices, and book cars online securely.",
    mainImage: "/projects/car/car-main.png",
    gallery: [
      "/projects/car/car-1.png",
      "/projects/car/car-2.png",
      "/projects/car/car-3.png",
      "/projects/car/car-4.png"
    ],
    tech: ["Next.js", "Tailwind", "Node.js", "MongoDB"],
    features: [
      "Vehicle filtering system",
      "Secure authentication",
      "Online booking",
      "Payment integration",
      "Admin dashboard"
    ],
    duration: "2 Months",
    role: "Full Stack Developer",
    live: "https://car-rental-gules-chi.vercel.app",
    github: "#"
  },

  ecommerce: {
    title: "E-commerce Store",
    description:
      "A full-featured online shopping platform with product browsing, wishlist, cart, checkout, and admin panel.",
    mainImage: "/projects/ecom/go-main.png",
    gallery: [
      "/projects/ecom/go-1.png",
      "/projects/ecom/go-2.png",
      "/projects/ecom/go-3.png",
      "/projects/ecom/go-4.png"
    ],
    tech: ["Next.js", "Redux", "Stripe", "Node.js"],
    features: [
      "Shopping cart",
      "Wishlist system",
      "Secure payments",
      "Order tracking",
      "Admin panel"
    ],
    duration: "3 Months",
    role: "Full Stack Developer",
    live: "https://go-cart-beta-khaki.vercel.app",
    github: "#"
  },

  "movie-booking": {
    title: "Movie Booking App",
    description:
      "Cinema ticket booking platform with showtimes, seat selection, and secure payments.",
    mainImage: "/projects/movie/movie-main.png",
    gallery: [
      "/projects/movie/movie-1.png",
      "/projects/movie/movie-2.png",
      "/projects/movie/movie-3.png",
      "/projects/movie/movie-4.png"
    ],
    tech: ["React", "Next.js", "Node"],
    features: [
      "Seat selection",
      "Showtime browsing",
      "Booking history",
      "Online payments"
    ],
    duration: "2 Months",
    role: "Frontend Developer",
    live: "https://quick-show-app-jet.vercel.app/",
    github: "#"
  },

  "book-library": {
    title: "Book Library System",
    description:
      "Digital library platform allowing users to browse, search, and track reading progress.",
    mainImage: "/projects/book/book-main.png",
    gallery: [
      "/projects/book/book-1.png",
      "/projects/book/book-2.png",
      "/projects/book/book-3.png",
      "/projects/book/book-4.png"
    ],
    tech: ["Next.js", "Prisma", "Postgres"],
    features: [
      "Book search",
      "Reading progress tracking",
      "Bookmark system",
      "Categories filtering"
    ],
    duration: "1.5 Months",
    role: "Full Stack Developer",
    live: "https://my-bookshop.vercel.app/",
    github: "#"
  }
};

export default function Projectdetailing() {
  const params = useSearchParams();
  const slug = params.get("project");

  const [project, setProject] = useState(null);
  const [popupImage, setPopupImage] = useState(null);

  useEffect(() => {
    if (slug) {
      setProject(projectsData[slug]);
    }
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-black">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-neutral-950 text-white pt-24 pb-20 min-h-screen">

      <div className="max-w-6xl mx-auto px-6">

        <Link href="/project" className="text-gray-400 mb-8 block">
          ← Back to Projects
        </Link>

        {/* HERO IMAGE */}
        <motion.img
          src={project.mainImage}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl w-full h-[420px] object-cover mb-10 shadow-xl"
        />

        <h1 className="text-5xl font-bold mb-6">
          {project.title}
        </h1>

        <p className="text-gray-400 mb-10 text-lg">
          {project.description}
        </p>

        {/* EXTRA DETAILS */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-900 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Duration</p>
            <p className="font-semibold">{project.duration}</p>
          </div>
          <div className="bg-gray-900 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Role</p>
            <p className="font-semibold">{project.role}</p>
          </div>
          <div className="bg-gray-900 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Tech Stack</p>
            <p className="font-semibold">
              {project.tech.slice(0, 3).join(" • ")}
            </p>
          </div>
        </div>

        {/* FEATURES */}
        <div className="bg-gray-900 p-6 rounded-xl mb-12">
          <h2 className="text-xl mb-4 text-orange-400">
            Key Features
          </h2>
          <ul className="grid md:grid-cols-2 gap-2">
            {project.features.map((f, i) => (
              <li key={i} className="text-gray-300">
                • {f}
              </li>
            ))}
          </ul>
        </div>

        {/* IMAGE GALLERY */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {project.gallery.map((img, i) => (
            <motion.img
              key={i}
              src={img}
              whileHover={{ scale: 1.08 }}
              onClick={() => setPopupImage(img)}
              className="rounded-xl h-44 object-cover cursor-pointer"
            />
          ))}
        </div>

        {/* TECH STACK */}
        <div className="mb-12">
          <h2 className="text-2xl mb-4 text-orange-400">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-3">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="bg-gray-800 px-4 py-2 rounded-full text-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* LINKS */}
        <div className="flex gap-6">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 px-8 py-3 rounded-lg hover:bg-orange-600 transition"
          >
            Live Project
          </a>

         
        </div>
      </div>

      {/* IMAGE POPUP */}
      {popupImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setPopupImage(null)}
        >
          <img
            src={popupImage}
            className="max-h-[90%] max-w-[90%] rounded-xl"
          />
        </div>
      )}
    </div>
  );
}
