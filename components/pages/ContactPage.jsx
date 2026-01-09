'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white">
      
      {/* Top Header */}
      <div className="max-w-6xl mx-auto px-4 pt-16">
        {/* Contact Me */}
        <h1 className="text-5xl font-bold mb-4">Contact Me</h1>
        
        {/* For Any Project Knock Us */}
        <p className="text-gray-400 text-lg mb-8">For Any Project Knock Us</p>
        
        {/* Gray Line */}
        <div className="h-px bg-gray-800 w-full mb-12"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row">
          
          {/* Left Side - Get in Touch With Us */}
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-7xl font-bold mb-12">Get in<br/>Touch<br/>With Us</h2>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Field */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full bg-transparent border-b border-gray-700 text-amber-50 py-3 focus:outline-none focus:border-white text-lg placeholder-white"
                  required
                />
              </div>

              {/* Subject Field */}
              <div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full bg-transparent border-b border-gray-700 text-amber-50 py-3 focus:outline-none focus:border-white text-lg placeholder-white"
                  required
                />
              </div>

              {/* Message Field */}
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows="4"
                  className="w-full bg-transparent border-b border-gray-700 text-amber-50 py-3 focus:outline-none focus:border-white text-lg placeholder-white resize-none"
                  required
                />
              </div>

              {/* Send Button */}
              <button
                type="submit"
                className="w-full bg-orange-500 text-black py-4 font-medium text-lg hover:bg-amber-400 transition"
              >
                SEND
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-20">
  {/* Your Big Image */}
  <div className="w-[90%] mx-auto">
    <img 
      src="/laptop.png" 
      alt="Laptop" 
      className="w-full h-auto object-cover"
    />
  </div>
  
  {/* Contact Info Below Image */}
<div className="w-[90%] mx-auto px-4 py-12">
  <div className="flex flex-col md:flex-row md:justify-between space-y-4 md:space-y-0">
    <p className="text-lg">Jaipur Road, ITI Campus ke Saamne,
                                Sikar – Rajasthan</p>
    <p className="text-lg">+91 8852897192</p>
    <p className="text-lg">rahulsaini8989iu@gmail.com</p>
  </div>
</div>
</div>

    </div>
  );
}