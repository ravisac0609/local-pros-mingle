
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { User, LogIn } from 'lucide-react';

const AuthLinks = () => {
  const { isAuthenticated, currentUser } = useAuth();

  if (isAuthenticated && currentUser) {
    return (
      <Link
        to={currentUser.role === 'user' ? '/profile' : '/professional-profile'}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors"
      >
        <User className="w-5 h-5" />
        <span className="hidden sm:inline">My Profile</span>
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        to="/login"
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors"
      >
        <LogIn className="w-5 h-5" />
        <span className="hidden sm:inline">Login</span>
      </Link>
      <Link
        to="/register"
        className="hidden sm:block px-4 py-2 rounded-full border border-primary text-primary bg-white hover:bg-primary/10 transition-colors"
      >
        Register
      </Link>
    </div>
  );
};

export default AuthLinks;
