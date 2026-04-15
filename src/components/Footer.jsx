import React from 'react';

const Footer = () => {
  return (
    <footer id="contact-us" className="bg-[#1a1a1a] text-gray-300 py-20 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Get in Touch</h2>
            <p className="mb-8 text-gray-400">Feel free to get in touch with us</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="w-full bg-transparent border-b border-gray-600 px-0 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full bg-transparent border-b border-gray-600 px-0 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full bg-transparent border-b border-gray-600 px-0 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
              />
              <textarea 
                placeholder="Drop us a line" 
                rows="4"
                className="w-full bg-transparent border-b border-gray-600 px-0 py-3 text-white focus:outline-none focus:border-green-500 transition-colors resize-none"
              ></textarea>
              
              <button 
                type="button" 
                className="bg-green-700 hover:bg-green-600 text-white px-10 py-3 rounded-full font-medium transition-colors tracking-wide"
              >
                Send
              </button>
            </form>
          </div>

          {/* Right Column: Office Addresses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {/* Bangladesh Office */}
            <div>
              <h3 className="text-white font-bold md:text-lg mb-4 uppercase tracking-wider text-sm">CORPORATE OFFICE</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                180/C Sher-e Bangla Road, Zigatola, Dhaka-1206<br />
                Bangladesh.
              </p>
              <p className="text-gray-400 text-sm">
                Email: <a href="mailto:maksud@ecomodabd.com " className="text-green-500 hover:text-green-400">maksud@ecomodabd.com </a><br />
                Phone: +880 1811296002​
              </p>
            </div>

            {/* USA Office */}
            {/* <div>
              <h3 className="text-white font-bold md:text-lg mb-4 uppercase tracking-wider text-sm">USA Office</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Aus Bangla Jutex<br />
                Mailing Address: 572 Le Parc Cir<br />
                Buffalo Grove, IL 60089<br />
                United States
              </p>
              <p className="text-gray-400 text-sm">
                Email: <a href="mailto:info@ausbanglajutex.com" className="text-green-500 hover:text-green-400">info@ausbanglajutex.com</a><br />
                Phone: +1 (630) 344-3327
              </p>
            </div> */}

            {/* Factory Address */}
            <div className="sm:col-span-2 mt-4 pt-8 border-t border-gray-800">
              <h3 className="text-white font-bold md:text-lg mb-4 uppercase tracking-wider text-sm">Factory Address</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
               180/C Sher-e Bangla Road, Zigatola, Dhaka-1206<br />
                Bangladesh.
              </p>
              <p className="text-gray-400 text-sm">
                Email: <a href="mailto:nfo@ecomodabd.com " className="text-green-500 hover:text-green-400">nfo@ecomodabd.com </a><br />
                Phone: +880 1811296002​
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-20 pt-8 border-t border-gray-800 text-center text-sm text-gray-500 flex justify-between items-center">
          <p>© 2026. Eco Moda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;