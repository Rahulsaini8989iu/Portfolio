'use client';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaCopyright } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-black text-white py-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4">

                {/* Top Section - "Get in Touch With Us" */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-2xl font-bold mb-6">Let's Build Something Great</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">

                        {/* Email */}
                        <div className="flex flex-col items-center">
                            <FaEnvelope className="text-2xl text-gray-400 mb-3" />
                            <p className="text-gray-300">rahulsaini8989iu@gmai    l.com</p>
                            <p className="text-sm text-gray-500 mt-1">Email</p>
                        </div>

                        {/* Address */}
                        <div className="flex flex-col items-center">
                            <FaMapMarkerAlt className="text-2xl text-gray-400 mb-3" />
                            <p className="text-gray-300">Jaipur Road, ITI Campus ke Saamne,
                                Sikar – Rajasthan</p>
                            <p className="text-sm text-gray-500 mt-1">Address</p>
                        </div>

                        {/* Phone Numbers */}
                        <div className="flex flex-col items-center">
                            <FaPhone className="text-2xl text-gray-400 mb-3" />
                            <p className="text-gray-300">+91 8852897192</p>
                            <p className="text-sm text-gray-500 mt-1">Phone</p>
                        </div>

                    </div>
                </div>

                {/* Bottom Section - Copyright */}
                <div className="border-t border-gray-800 pt-8 text-center">
                    <div className="flex items-center justify-center text-gray-400">
                        <p>© 2024. <span className="text-white font-semibold">R@HUL</span>. All rights reserved.</p>
                    </div>
                </div>

            </div>
        </footer>
    );
}