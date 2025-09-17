import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}>
              Bella Vista
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`font-medium transition-colors duration-300 hover:text-yellow-600 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+1234567890"
              className={`flex items-center space-x-2 transition-colors duration-300 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              } hover:text-yellow-600`}
            >
              <Phone size={18} />
              <span className="font-medium">(123) 456-7890</span>
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-yellow-600 text-white px-6 py-2 rounded-full font-medium hover:bg-yellow-700 transition-colors duration-300"
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}
          >
            {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg">
            <nav className="flex flex-col py-4">
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-yellow-600 transition-colors duration-300 text-left"
                >
                  {item}
                </button>
              ))}
              <div className="border-t border-gray-200 mt-4 pt-4 px-4">
                <a
                  href="tel:+1234567890"
                  className="flex items-center space-x-2 text-gray-700 hover:text-yellow-600 transition-colors duration-300 mb-4"
                >
                  <Phone size={18} />
                  <span className="font-medium">(123) 456-7890</span>
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-yellow-600 text-white px-6 py-2 rounded-full font-medium hover:bg-yellow-700 transition-colors duration-300"
                >
                  Reserve Table
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;