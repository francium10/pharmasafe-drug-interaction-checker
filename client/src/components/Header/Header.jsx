import React from 'react';
import { Pill, RefreshCw, Info } from 'lucide-react';
import './Header.css';

const Header = ({ onClear, onInfo }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="header-brand">
            <div className="header-logo">
              <Pill size={24} />
            </div>
            <div className="header-text">
              <h1 className="header-title">PharmaSafe</h1>
              <p className="header-subtitle">Drug Interaction Checker</p>
            </div>
          </div>
          
          <div className="header-actions">
            <button 
              className="header-btn header-btn-info"
              onClick={onInfo}
              aria-label="Information"
            >
              <Info size={20} />
            </button>
            <button 
              className="header-btn header-btn-clear"
              onClick={onClear}
            >
              <RefreshCw size={18} />
              <span>Clear All</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
