
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  placeholder = "Search for professionals...",
  className
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className={cn(
        "w-full relative transition-all duration-300",
        className
      )}
    >
      <div className={cn(
        "relative flex items-center w-full overflow-hidden bg-primary/50 rounded-full transition-all duration-300",
        isFocused ? "ring-2 ring-ring/20" : "ring-0",
      )}>
        <div className="absolute left-4 text-muted-foreground">
          <Search size={18} />
        </div>
        
        <input
          type="text"
          className="w-full bg-transparent border-none outline-none py-3 pl-10 pr-4 text-foreground placeholder:text-muted-foreground"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        
        {query && (
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setQuery('')}
          >
            Clear
          </button>
        )}
      </div>
    </form>
  );
};

export default SearchBar;
