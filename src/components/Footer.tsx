import React from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href="https://github.com/itsgeorgema"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-purple-400 transition-colors duration-300 transform-gpu hover:scale-125 transition-transform duration-500 ease-out cursor-can-hover"
              aria-label="GitHub"
            >
              <FiGithub size={30} />
            </a>
            <a
              href="https://www.linkedin.com/in/ggeorgema"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-purple-400 transition-colors duration-300 transform-gpu hover:scale-125 transition-transform duration-500 ease-out cursor-can-hover"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={30} />
            </a>
          </div>
          
          {/* Copyright */}
          <p className="text-gray-400 text-md">
            © {currentYear} George Ma
          </p>
        </div>
      </div>
    </footer>
  );
}

