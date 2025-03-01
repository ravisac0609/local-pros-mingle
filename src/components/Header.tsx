
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import CategoryDropdown from './CategoryDropdown';
import AuthLinks from './AuthLinks';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  useEffect(() => {
    // Close mobile menu when route changes
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed w-full top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-subtle py-3' : 'bg-white/50 backdrop-blur-lg py-4'
      }`}
    >
      <div className="container-fluid mx-auto flex justify-between items-center">
        {/* Left side: Category dropdown */}
        <div className="flex-shrink-0">
          <CategoryDropdown />
        </div>
        
        {/* Center: Logo */}
        <div className="flex-shrink-0">
          <Link to="/" className="text-xl font-semibold">
            FindProfessionals
          </Link>
        </div>
        
        {/* Right side: Navigation & Auth */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-sm hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/professionals" className="text-sm hover:text-primary transition-colors">
              Professionals
            </Link>
          </nav>
          
          <AuthLinks />
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t absolute w-full left-0 right-0 shadow-lg">
          <nav className="container-fluid py-4 flex flex-col gap-4">
            <Link to="/" className="px-3 py-2 hover:bg-gray-100 rounded-md">
              Home
            </Link>
            <Link to="/professionals" className="px-3 py-2 hover:bg-gray-100 rounded-md">
              Professionals
            </Link>
            <Link to="/login" className="px-3 py-2 hover:bg-gray-100 rounded-md">
              Login
            </Link>
            <Link to="/register" className="px-3 py-2 hover:bg-gray-100 rounded-md">
              Register
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
