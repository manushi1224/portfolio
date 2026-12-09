"use client";
import Link from "next/link";
import React, { useState } from "react";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-40 py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" onClick={closeMenu}>
          <span className="text-2xl font-display font-bold text-black">
            Manushi <span className="text-accent-primary">Oza</span>
          </span>
        </Link>
        
        <div className="md:hidden">
          <button 
            onClick={toggleMenu} 
            className="text-2xl focus:outline-none text-black"
            aria-label="Toggle menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
        
        <ul className="hidden md:flex items-center space-x-2">
          <li>
            <Link 
              href="#about" 
              className="px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors duration-200 font-medium"
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              href="#work" 
              className="px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors duration-200 font-medium"
            >
              Work
            </Link>
          </li>
          <li>
            <Link 
              href="#skills" 
              className="px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors duration-200 font-medium"
            >
              Stack
            </Link>
          </li>
          <li>
            <Link 
              href="#experience" 
              className="px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors duration-200 font-medium"
            >
              Experience
            </Link>
          </li>
          <li>
            <Link
              href="#contact"
              className="ml-4 px-6 py-2 bg-accent-primary text-white rounded-lg font-display font-semibold hover:bg-accent-secondary hover:text-white transition-colors duration-200"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
      
      {/* Mobile menu */}
      <div
        className={`md:hidden mt-4 space-y-2 ${isOpen ? "flex flex-col" : "hidden"}`}
      >
        <Link href="#about" onClick={closeMenu} className="block px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors">
          About
        </Link>
        <Link href="#work" onClick={closeMenu} className="block px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors">
          Work
        </Link>
        <Link href="#skills" onClick={closeMenu} className="block px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors">
          Stack
        </Link>
        <Link href="#experience" onClick={closeMenu} className="block px-3 py-2 text-gray-600 hover:text-accent-primary transition-colors">
          Experience
        </Link>
        <Link
          href="#contact"
          onClick={closeMenu}
          className="block px-3 py-2 bg-accent-primary text-white rounded-lg font-display font-semibold hover:bg-accent-secondary hover:text-white transition-colors"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
