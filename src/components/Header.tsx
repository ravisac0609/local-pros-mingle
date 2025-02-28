
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, MapPin, User, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import CategoryDropdown from './CategoryDropdown';

const Header: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  
  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 bg-background/80 backdrop-blur-xl",
      scrolled ? "shadow-subtle" : ""
    )}>
      <div className="container-fluid flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-semibold text-lg tracking-tight">Meet</span>
          </Link>
          <CategoryDropdown />
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" icon={<Home size={18} />} label="Home" active={location.pathname === '/'} />
          <NavLink to="/professionals" icon={<User size={18} />} label="Professionals" active={location.pathname.startsWith('/professionals')} />
          <NavLink to="/search" icon={<Search size={18} />} label="Search" active={location.pathname === '/search'} />
          <NavLink to="/nearby" icon={<MapPin size={18} />} label="Nearby" active={location.pathname === '/nearby'} />
        </nav>
        
        <div className="md:hidden">
          <MobileNav location={location} />
        </div>
      </div>
    </header>
  );
};

interface NavLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ to, icon, label, active }) => {
  return (
    <Link 
      to={to} 
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-full transition-all text-sm font-medium",
        active 
          ? "bg-primary text-primary-foreground" 
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
      )}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

interface MobileNavProps {
  location: ReturnType<typeof useLocation>;
}

const MobileNav: React.FC<MobileNavProps> = ({ location }) => {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-lg border border-border rounded-full shadow-lg px-4 py-2 w-[90%] max-w-xs">
      <div className="flex items-center justify-around">
        <MobileNavLink to="/" icon={<Home size={20} />} active={location.pathname === '/'} />
        <MobileNavLink to="/professionals" icon={<User size={20} />} active={location.pathname.startsWith('/professionals')} />
        <MobileNavLink to="/search" icon={<Search size={20} />} active={location.pathname === '/search'} />
        <MobileNavLink to="/nearby" icon={<MapPin size={20} />} active={location.pathname === '/nearby'} />
      </div>
    </div>
  );
};

interface MobileNavLinkProps {
  to: string;
  icon: React.ReactNode;
  active: boolean;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ to, icon, active }) => {
  return (
    <Link 
      to={to} 
      className={cn(
        "p-3 rounded-full transition-all btn-scale",
        active 
          ? "bg-primary text-primary-foreground" 
          : "text-muted-foreground"
      )}
    >
      {icon}
    </Link>
  );
};

export default Header;
