
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Filter, Search as SearchIcon, X } from 'lucide-react';
import Header from '@/components/Header';
import ProfessionalCard from '@/components/ProfessionalCard';
import { categories, professionals } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { getMainCategoryById, getSubCategoryById } from '@/data/categoryHierarchy';

const Professionals = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const subcategoryParam = searchParams.get('subcategory');
  const distanceParam = parseInt(searchParams.get('distance') || '10');
  
  const [isLoaded, setIsLoaded] = useState(false);
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [maxDistance, setMaxDistance] = useState(distanceParam);
  
  // Determine which category/subcategory is selected
  const mainCategory = categoryParam ? getMainCategoryById(categoryParam) : undefined;
  const subcategory = subcategoryParam && mainCategory 
    ? getSubCategoryById(mainCategory.id, subcategoryParam) 
    : undefined;
  
  // Filter professionals based on category/subcategory
  // In a real app, professionals would have categoryId and subcategoryId fields
  // For this demo, we'll filter just by categoryId since that's in the existing data model
  let filteredProfessionals = professionals;
  
  if (categoryParam) {
    filteredProfessionals = professionals.filter(pro => pro.categoryId === categoryParam);
  }
  
  if (subcategoryParam) {
    // In a real app, you would filter by subcategoryId
    // For now, we'll just use the same filter as category since our data model only has categoryId
    filteredProfessionals = professionals.filter(pro => pro.categoryId === subcategoryParam);
  }
  
  // Filter by distance
  filteredProfessionals = filteredProfessionals.filter(pro => pro.distance <= maxDistance);
  
  // Filter by search query
  if (searchQuery) {
    filteredProfessionals = filteredProfessionals.filter(pro => 
      pro.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pro.profession.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  // Simulate loading for smooth animations
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  
  // Clear search
  const handleClearSearch = () => {
    setSearchQuery('');
  };
  
  // Handle distance change
  const handleDistanceChange = (distance: number) => {
    setMaxDistance(distance);
    
    const params = new URLSearchParams(searchParams);
    params.set('distance', distance.toString());
    setSearchParams(params);
  };
  
  // Determine the header text based on what's selected
  let headerText = 'All Professionals';
  let subheaderText = `${filteredProfessionals.length} professionals available`;
  
  if (mainCategory && subcategory) {
    headerText = subcategory.name;
    subheaderText = `${filteredProfessionals.length} ${subcategory.name.toLowerCase()} available`;
  } else if (mainCategory) {
    headerText = mainCategory.name;
    subheaderText = `${filteredProfessionals.length} professionals in ${mainCategory.name.toLowerCase()}`;
  }
  
  // Determine back link
  const backLink = mainCategory && subcategory 
    ? `/category/${mainCategory.id}` 
    : '/';
  
  const backText = mainCategory && subcategory 
    ? `Back to ${mainCategory.name}` 
    : 'Back to Home';

  return (
    <div className="page-container pb-20 md:pb-0">
      <Header />
      
      <main className={`container-fluid pt-28 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="animate-slide-up">
          <Link
            to={backLink}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>{backText}</span>
          </Link>
          
          <h1 className="text-3xl font-semibold mb-2">{headerText}</h1>
          <p className="text-muted-foreground mb-6">
            {subheaderText}
          </p>
          
          {/* Search and Filter */}
          <div className="mb-8">
            <div className="relative mb-4">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                <SearchIcon size={18} />
              </div>
              
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search professionals by name or profession..."
                className="w-full pl-10 pr-16 py-3 bg-primary/50 rounded-full border-none outline-none focus:ring-2 ring-ring/20"
              />
              
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-14 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={16} />
                </button>
              )}
              
              <button
                type="button"
                onClick={() => setFiltersVisible(!filtersVisible)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Filter size={18} />
              </button>
            </div>
            
            {/* Additional Filters */}
            {filtersVisible && (
              <div className="p-4 bg-background rounded-xl border border-border shadow-subtle animate-slide-down mb-4">
                <h3 className="text-sm font-medium mb-3">Maximum distance</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {[5, 10, 25, 50, 100].map((distance) => (
                    <button
                      key={distance}
                      type="button"
                      onClick={() => handleDistanceChange(distance)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                        maxDistance === distance
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/50 text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {distance} km
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Display Professionals */}
          {filteredProfessionals.length > 0 ? (
            <div className="grid-layout">
              {filteredProfessionals.map((professional) => (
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
          ) : (
            <div className="text-center py-12 bg-muted/20 rounded-xl">
              <p className="text-lg">No professionals found</p>
              <p className="text-sm text-muted-foreground mt-2">
                Try adjusting your search or filters to find more professionals
              </p>
              {(searchQuery || maxDistance < 100) && (
                <div className="mt-4 flex justify-center gap-2">
                  {searchQuery && (
                    <button
                      onClick={handleClearSearch}
                      className="px-4 py-2 bg-muted rounded-md text-sm hover:bg-muted/80 transition-colors"
                    >
                      Clear Search
                    </button>
                  )}
                  {maxDistance < 100 && (
                    <button
                      onClick={() => handleDistanceChange(100)}
                      className="px-4 py-2 bg-muted rounded-md text-sm hover:bg-muted/80 transition-colors"
                    >
                      Increase Distance (100km)
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Professionals;
