import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, X, Loader2 } from 'lucide-react';
import { useDrugSearch, useCategories, useDebounce } from '../../hooks/useApi';
import './DrugSearch.css';

const DrugSearch = ({ onSelectDrug, selectedDrugs }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  
  const debouncedQuery = useDebounce(query, 300);
  const { results, loading, search, clearResults } = useDrugSearch();
  const { categories } = useCategories();

  // Filter out already selected drugs
  const filteredResults = results.filter(
    drug => !selectedDrugs.find(d => d._id === drug._id || d.name === drug.name)
  );

  useEffect(() => {
    if (debouncedQuery.length >= 2) {
      search(debouncedQuery, category);
      setShowResults(true);
    } else {
      clearResults();
      setShowResults(false);
    }
    setHighlightedIndex(-1);
  }, [debouncedQuery, category, search, clearResults]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    if (!showResults || filteredResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < filteredResults.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : 0);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredResults[highlightedIndex]) {
          handleSelectDrug(filteredResults[highlightedIndex]);
        }
        break;
      case 'Escape':
        setShowResults(false);
        setHighlightedIndex(-1);
        break;
      default:
        break;
    }
  };

  const handleSelectDrug = (drug) => {
    onSelectDrug(drug);
    setQuery('');
    clearResults();
    setShowResults(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    if (query.length >= 2) {
      search(query, e.target.value);
    }
  };

  return (
    <div className="drug-search" ref={searchRef}>
      <div className="search-row">
        <div className="search-input-wrapper">
          <label className="search-label">
            <Search size={16} className="label-icon" />
            Search Medications
          </label>
          <div className="search-input-container">
            <Search size={20} className="search-icon" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => query.length >= 2 && setShowResults(true)}
              placeholder="Type medication name (e.g., Warfarin, Aspirin)..."
              className="search-input"
              autoComplete="off"
            />
            {query && (
              <button 
                className="search-clear"
                onClick={() => {
                  setQuery('');
                  clearResults();
                  inputRef.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            )}
            {loading && (
              <Loader2 size={20} className="search-loader" />
            )}
          </div>

          {/* Search Results Dropdown */}
          {showResults && (
            <div className="search-results">
              {loading ? (
                <div className="search-results-loading">
                  <Loader2 size={20} className="animate-spin" />
                  <span>Searching...</span>
                </div>
              ) : filteredResults.length > 0 ? (
                filteredResults.map((drug, index) => (
                  <div
                    key={drug._id}
                    className={`search-result-item ${index === highlightedIndex ? 'highlighted' : ''}`}
                    onClick={() => handleSelectDrug(drug)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                  >
                    <div className="result-info">
                      <span className="result-name">{drug.name}</span>
                      <span className="result-details">
                        {drug.brandNames?.[0] || drug.genericName} • {drug.drugClass}
                      </span>
                    </div>
                    <span className="result-category">{drug.category}</span>
                  </div>
                ))
              ) : query.length >= 2 ? (
                <div className="search-results-empty">
                  <Search size={20} />
                  <span>No medications found</span>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="category-filter">
          <label className="search-label">
            <Filter size={16} className="label-icon" />
            Filter by Category
          </label>
          <select
            value={category}
            onChange={handleCategoryChange}
            className="category-select"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default DrugSearch;
