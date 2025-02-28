
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import LocationFilter from '@/components/LocationFilter';
import CategoryGrid from '@/components/CategoryGrid';
import Header from '@/components/Header';
import { categories } from '@/data/mockData';

const Index = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [distance, setDistance] = useState(10);
  const [location, setLocation] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Simulate loading for smooth animations
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Navigate to search page with the query and distance parameters
    navigate(`/search?q=${encodeURIComponent(query)}&distance=${distance}`);
  };
  
  const handleDistanceChange = (value: number) => {
    setDistance(value);
    console.log(`Distance set to: ${value}km`);
  };
  
  const handleLocationChange = (value: string) => {
    setLocation(value);
    console.log(`Location set to: ${value}`);
  };

  return (
    <div className="page-container pb-20 md:pb-0">
      <Header />
      
      <main className={`container-fluid pt-28 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <section className="mb-12">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-semibold mb-4 tracking-tight">
              Find local professionals near you
            </h1>
            <p className="text-lg text-muted-foreground">
              Connect with trusted professionals in your area for any service you need
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <SearchBar onSearch={handleSearch} className="flex-1" />
              <LocationFilter 
                onDistanceChange={handleDistanceChange}
                onLocationChange={handleLocationChange}
              />
            </div>
          </div>
        </section>
        
        <section className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-medium">Browse Categories</h2>
            <Link to="/professionals" className="flex items-center gap-1 text-sm hover:underline">
              View all
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="overflow-y-auto max-h-[70vh] pr-2 pb-4">
            <CategoryGrid 
              categories={categories} 
              viewAllLink="/professionals" 
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
