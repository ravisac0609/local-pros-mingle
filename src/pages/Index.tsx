
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import LocationFilter from '@/components/LocationFilter';
import CategoryGrid from '@/components/CategoryGrid';
import ProfessionalCard from '@/components/ProfessionalCard';
import Header from '@/components/Header';
import { featuredCategories, popularProfessionals } from '@/data/mockData';

const Index = () => {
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
    // In a real app, we would use this to update results
    console.log(`Searching for: ${query}`);
  };
  
  const handleDistanceChange = (value: number) => {
    setDistance(value);
    // In a real app, we would use this to update results
    console.log(`Distance set to: ${value}km`);
  };
  
  const handleLocationChange = (value: string) => {
    setLocation(value);
    // In a real app, we would use this to update results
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
        
        <section className="mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-medium">Popular Categories</h2>
            <Link to="/professionals" className="flex items-center gap-1 text-sm hover:underline">
              View all
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <CategoryGrid categories={featuredCategories} />
        </section>
        
        <section className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-medium">Top Rated Professionals</h2>
            <Link to="/professionals" className="flex items-center gap-1 text-sm hover:underline">
              View all
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid-layout">
            {popularProfessionals.map((professional) => (
              <ProfessionalCard
                key={professional.id}
                id={professional.id}
                name={professional.name}
                profession={professional.profession}
                rating={professional.rating}
                reviews={professional.reviews}
                distance={professional.distance}
                imageUrl={professional.imageUrl}
                phone={professional.phone}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
