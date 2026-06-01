import { useState, useEffect } from 'react';
import { Link } from 'react-router';

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="editorial-grid py-6">
        <div className="col-span-12 flex items-center justify-between">
          {/* Name/Logo */}
          <Link to="/" className="editorial-body font-medium">
            Studio Name
          </Link>

          {/* Navigation Menu */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => scrollToSection('intro')}
              className="editorial-caption hover:opacity-100 opacity-70 transition-opacity"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="editorial-caption hover:opacity-100 opacity-70 transition-opacity"
            >
              About
            </button>
            <button className="editorial-caption hover:opacity-100 opacity-70 transition-opacity">
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
