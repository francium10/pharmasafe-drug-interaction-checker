import { useState, useEffect, useCallback } from 'react';
import { drugAPI, interactionAPI } from '../services/api';

// Hook for searching drugs
export const useDrugSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (query, category = '') => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await drugAPI.search(query, category);
      setResults(response.data || []);
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return { results, loading, error, search, clearResults };
};

// Hook for fetching drug categories
export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await drugAPI.getCategories();
        setCategories(response.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};

// Hook for checking drug interactions
export const useInteractionCheck = () => {
  const [interactions, setInteractions] = useState([]);
  const [summary, setSummary] = useState({ total: 0, severe: 0, moderate: 0, mild: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [checked, setChecked] = useState(false);

  const checkInteractions = useCallback(async (drugNames) => {
    if (!drugNames || drugNames.length < 2) {
      setError('Please select at least 2 drugs');
      return;
    }

    setLoading(true);
    setError(null);
    setChecked(false);

    try {
      const response = await interactionAPI.check(drugNames);
      setInteractions(response.data || []);
      setSummary(response.summary || { total: 0, severe: 0, moderate: 0, mild: 0 });
      setChecked(true);
    } catch (err) {
      setError(err.message);
      setInteractions([]);
      setSummary({ total: 0, severe: 0, moderate: 0, mild: 0 });
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setInteractions([]);
    setSummary({ total: 0, severe: 0, moderate: 0, mild: 0 });
    setError(null);
    setChecked(false);
  }, []);

  return { interactions, summary, loading, error, checked, checkInteractions, reset };
};

// Hook for getting interaction stats
export const useInteractionStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await interactionAPI.getStats();
        setStats(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error };
};

// Hook for debouncing values
export const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Hook for managing selected drugs
export const useSelectedDrugs = () => {
  const [selectedDrugs, setSelectedDrugs] = useState([]);

  const addDrug = useCallback((drug) => {
    setSelectedDrugs(prev => {
      if (prev.find(d => d._id === drug._id || d.name === drug.name)) {
        return prev;
      }
      return [...prev, drug];
    });
  }, []);

  const removeDrug = useCallback((drugId) => {
    setSelectedDrugs(prev => prev.filter(d => d._id !== drugId && d.name !== drugId));
  }, []);

  const clearDrugs = useCallback(() => {
    setSelectedDrugs([]);
  }, []);

  return { selectedDrugs, addDrug, removeDrug, clearDrugs };
};
