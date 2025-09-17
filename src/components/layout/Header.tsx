import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Button from '../ui/Button';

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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-800 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">TK</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-lg ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                TechKonnect
              </span>
              <span className={`text-xs ${isScrolled ? 'text-gray-600' : 'text-gray-300'}`}>
                Kenya Solutions
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['services', 'process', 'about', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize transition-colors hover:text-orange-400 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item === 'services' ? 'Our Services' : item}
              </button>
            ))}
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-orange-400" />
              <span className={`text-sm ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
                +254 700 123 456
              </span>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              variant="primary" 
              onClick={() => scrollToSection('contact')}
            >
              Free Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? 
              <X className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} /> : 
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            }
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
            <nav className="px-4 py-6 space-y-4">
              {['services', 'process', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left py-2 text-gray-700 hover:text-orange-400 capitalize"
                >
                  {item === 'services' ? 'Our Services' : item}
                </button>
              ))}
              <div className="pt-4 border-t">
                <Button 
                  variant="primary" 
                  className="w-full"
                  onClick={() => scrollToSection('contact')}
                >
                  Free Consultation
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;