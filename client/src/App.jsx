import React, { useState, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import {
  Header,
  DrugSearch,
  SelectedDrugs,
  InteractionResults,
  InfoModal
} from './components';
import { useSelectedDrugs, useInteractionCheck } from './hooks/useApi';
import './App.css';

function App() {
  const [showInfoModal, setShowInfoModal] = useState(false);
  
  const { selectedDrugs, addDrug, removeDrug, clearDrugs } = useSelectedDrugs();
  const { 
    interactions, 
    summary, 
    loading, 
    error, 
    checked, 
    checkInteractions, 
    reset 
  } = useInteractionCheck();

  const handleSelectDrug = useCallback((drug) => {
    addDrug(drug);
    toast.success(`Added ${drug.name}`, { duration: 2000 });
  }, [addDrug]);

  const handleRemoveDrug = useCallback((drugId) => {
    const drug = selectedDrugs.find(d => d._id === drugId || d.name === drugId);
    removeDrug(drugId);
    if (drug) {
      toast(`Removed ${drug.name}`, { icon: '🗑️', duration: 2000 });
    }
    reset();
  }, [selectedDrugs, removeDrug, reset]);

  const handleCheckInteractions = useCallback(async () => {
    if (selectedDrugs.length < 2) {
      toast.error('Please select at least 2 medications');
      return;
    }
    
    const drugNames = selectedDrugs.map(d => d.name);
    await checkInteractions(drugNames);
    
    // Scroll to results
    setTimeout(() => {
      const resultsElement = document.getElementById('results-section');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }, [selectedDrugs, checkInteractions]);

  const handleClearAll = useCallback(() => {
    clearDrugs();
    reset();
    toast('All cleared', { icon: '🔄', duration: 2000 });
  }, [clearDrugs, reset]);

  return (
    <div className="app">
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        }}
      />
      
      <Header 
        onClear={handleClearAll}
        onInfo={() => setShowInfoModal(true)}
      />

      <main className="main-content">
        <div className="container">
          {/* Search Section */}
          <section className="card search-section">
            <DrugSearch 
              onSelectDrug={handleSelectDrug}
              selectedDrugs={selectedDrugs}
            />
            
            <SelectedDrugs 
              drugs={selectedDrugs}
              onRemove={handleRemoveDrug}
              onCheck={handleCheckInteractions}
              loading={loading}
            />
          </section>

          {/* Results Section */}
          {(checked || error) && (
            <section id="results-section" className="results-section">
              {error ? (
                <div className="error-message">
                  <p>{error}</p>
                </div>
              ) : (
                <InteractionResults 
                  interactions={interactions}
                  summary={summary}
                  checked={checked}
                />
              )}
            </section>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>© 2024 PharmaSafe. Educational purposes only.</p>
            <p>Built with ❤️ by Francium Lufwendo</p>
          </div>
        </div>
      </footer>

      <InfoModal 
        isOpen={showInfoModal}
        onClose={() => setShowInfoModal(false)}
      />
    </div>
  );
}

export default App;
