
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Filter, X } from 'lucide-react';
import Header from '@/components/Header';
import ProfessionalCard from '@/components/ProfessionalCard';
import { searchProfessionals, getProfessionalsByCategory, categories } from '@/data/mockData';
import { cn } from '@/lib/utils';

const Search = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  const distanceParam = parseInt(searchParams.get('distance') || '10');
  
  const [query, setQuery] = useState(queryParam);
  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [maxDistance, setMaxDistance] = useState(distanceParam);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchResults, setSearchResults] = useState<ReturnType<typeof searchProfessionals>>([]);
  const [filtersVisible, setFiltersVisible] = useState(false);
  
  // Handle search when the component mounts or when query/category/distance changes
  useEffect(() => {
    const performSearch = () => {
      let results = queryParam ? searchProfessionals(queryParam) : [];
      
      // Apply category filter if active
      if (categoryParam && categoryParam !== 'all') {
        results = results.filter(pro => pro.categoryId === categoryParam);
      }
      
      // Apply distance filter
      results = results.filter(pro => pro.distance <= maxDistance);
      
      setSearchResults(results);
    };
    
    performSearch();
    
    // Simulate loading for smooth animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [queryParam, categoryParam, maxDistance]);
  
  // Update URL when search is performed
  const handleSearch = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (activeCategory) params.set('category', activeCategory);
    params.set('distance', maxDistance.toString());
    
    setSearchParams(params);
  };
  
  // Clear search
  const handleClearSearch = () => {
    setQuery('');
    setActiveCategory('');
    setSearchParams(new URLSearchParams({ distance: maxDistance.toString() }));
  };
  
  // Category selection
  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId === activeCategory ? '' : categoryId);
  };
  
  // Distance change
  const handleDistanceChange = (distance: number) => {
    setMaxDistance(distance);
    
    const params = new URLSearchParams(searchParams);
    params.set('distance', distance.toString());
    setSearchParams(params);
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <div className="page-container pb-20 md:pb-0">
      <Header />
      
      <main className={`container-fluid pt-28 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-semibold mb-4">Search Professionals</h1>
          
          <form onSubmit={handleSubmit} className="relative mb-6">
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                <SearchIcon size={18} />
              </div>
              
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for professionals, services, or categories..."
                className="w-full pl-10 pr-16 py-3 bg-primary/50 rounded-full border-none outline-none focus:ring-2 ring-ring/20"
              />
              
              {query && (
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
            
            {/* Filters section */}
            {filtersVisible && (
              <div className="mt-4 p-4 bg-background rounded-xl border border-border shadow-subtle animate-slide-down">
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-2">Maximum distance</h3>
                  <div className="flex flex-wrap gap-2">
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
              
                <h3 className="text-sm font-medium mb-3">Filter by category</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 10).map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategoryChange(category.id)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                        activeCategory === category.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/50 text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {category.name}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => navigate('/professionals')}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-muted/30 text-muted-foreground hover:bg-muted/50 transition-colors"
                  >
                    View all categories
                  </button>
                </div>
              </div>
            )}
          </form>
          
          {/* Search Results */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {queryParam && (
              <div className="mb-4">
                <p className="text-muted-foreground">
                  {searchResults.length === 0 
                    ? 'No results found'
                    : `Found ${searchResults.length} result${searchResults.length !== 1 ? 's' : ''}`}
                  {categoryParam && categoryParam !== 'all' && ` in ${categories.find(c => c.id === categoryParam)?.name || categoryParam}`}
                  {' '} for "{queryParam}" within {maxDistance} km
                </p>
              </div>
            )}
            
            {searchResults.length > 0 ? (
              <div className="grid-layout">
                {searchResults.map((professional) => (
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
            ) : queryParam ? (
              <div className="text-center py-12 bg-muted/20 rounded-xl">
                <p className="text-lg mb-2">No professionals found matching your criteria</p>
                <p className="text-sm text-muted-foreground">Try a different search term, distance range, or browse by category</p>
                <button 
                  onClick={() => navigate('/professionals')}
                  className="mt-4 px-4 py-2 bg-primary rounded-full text-sm font-medium hover:bg-primary/80 transition-colors"
                >
                  Browse all professionals
                </button>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg mb-2">Looking for something specific?</p>
                <p className="text-sm text-muted-foreground mb-6">Search for professionals, services, or browse popular categories</p>
                
                <h3 className="text-md font-medium mb-3">Popular searches</h3>
                <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                  {['Plumber', 'Electrician', 'Chef', 'Tutor', 'Carpenter', 'Painter'].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setQuery(term);
                        const params = new URLSearchParams();
                        params.set('q', term);
                        params.set('distance', maxDistance.toString());
                        setSearchParams(params);
                      }}
                      className="px-3 py-1.5 rounded-full text-xs bg-muted/50 hover:bg-muted transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Search;
