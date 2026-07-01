import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  // ADDED: "Certifications" to the links array
  const navLinks = ["Home", "About", "Products", "Factory", "Certifications"];

  // NAVIGATION LOGIC
  const handleNavClick = (item) => {
    setIsOpen(false);
    
    // ADDED: Map "Certifications" to the "compliance" ID, otherwise just use lowercase
    const targetId = item === "Certifications" ? "compliance" : item.toLowerCase();

    if (location.pathname !== "/") {
      if (targetId === "home") {
        navigate("/");
        window.scrollTo(0, 0);
      } else if (targetId === "products") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => {
          document
            .getElementById(targetId)
            ?.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    } else {
      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="fixed w-full z-100 top-0 flex justify-center px-4 md:px-6 pointer-events-none">
      {/* Main Navbar Pill */}
      <div
        className={`pointer-events-auto flex items-center justify-between px-6 md:px-10 py-4 w-full rounded-full transition-all duration-500 ease-in-out ${
          scrolled
            ? "max-w-250 mt-4 bg-white/90 backdrop-blur-xl border border-gray-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
            : "max-w-300 mt-6 bg-transparent border-transparent"
        }`}
      >
        {/* Typographic Logo (Clicking it acts as a Home button) */}
        <button
          onClick={() => handleNavClick("Home")}
          className="text-xl md:text-2xl font-serif font-black tracking-tighter text-[#0a2e1f] z-20 cursor-pointer flex justify-center items-center gap-2"
        >
          <img src="./Eco_Moda_logo.webp" alt="" width={24} height={24} />
          ECO <span className="text-[#0a2e1f]">MODA</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600 hover:text-green-700 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Desktop Call to Action */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNavClick("Contact")}
            className="bg-[#0a2e1f] text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-green-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-20 relative text-[#0a2e1f] p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto absolute top-22.5 w-[calc(100%-2rem)] max-w-sm bg-white/95 backdrop-blur-xl border border-gray-200/50 shadow-2xl rounded-3xl p-6 md:hidden flex flex-col gap-2 origin-top"
          >
            {navLinks.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className="text-left text-lg font-medium text-slate-800 py-3 px-4 rounded-xl hover:bg-green-50 hover:text-green-700 transition-colors"
              >
                {item}
              </button>
            ))}

            <div className="w-full h-px bg-gray-100 my-2"></div>

            <button
              onClick={() => handleNavClick("Contact")}
              className="w-full bg-[#0a2e1f] text-white py-4 rounded-full font-bold uppercase tracking-widest text-sm mt-2 active:scale-95 transition-transform"
            >
              Get in Touch
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;