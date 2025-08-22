import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Instagram, Linkedin, Briefcase, Facebook } from 'lucide-react';
import SocialLinks from './SocialLinks';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Skills', href: '/skills' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-card border-b border-slate-border/50' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="w-10 h-10 bg-gradient-ocean rounded-xl flex items-center justify-center text-white font-bold text-lg cursor-pointer transition-transform hover:scale-110">
              AR
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <span className={`navbar-underline px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  location === item.href 
                    ? 'text-primary active' 
                    : 'text-slate-text hover:text-primary'
                }`}>
                  {item.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <SocialLinks />
            
            {/* Install App Button - PWA */}
            <button 
              id="install-btn"
              className="hidden px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Install App
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-slate-text hover:text-primary transition-colors"
            data-testid="mobile-menu-button"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-card border-t border-slate-border/50">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <span className={`block px-3 py-2 text-base font-medium rounded-xl transition-all cursor-pointer ${
                  location === item.href
                    ? 'text-primary bg-primary/10'
                    : 'text-slate-text hover:text-primary hover:bg-slate-50'
                }`}>
                  {item.name}
                </span>
              </Link>
            ))}
            
            {/* Mobile Social Links */}
            <div className="pt-4 border-t border-slate-border mt-4">
              <div className="flex justify-center space-x-6">
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
