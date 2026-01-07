import React from 'react';
import { X, ListChecks, Zap } from 'lucide-react';
import './SelectedDrugs.css';

const SelectedDrugs = ({ drugs, onRemove, onCheck, loading }) => {
  return (
    <div className="selected-drugs">
      <div className="selected-header">
        <h3 className="selected-title">
          <ListChecks size={18} className="title-icon" />
          Selected Medications
          <span className="drug-count">{drugs.length}</span>
        </h3>
        <button 
          className="check-btn"
          onClick={onCheck}
          disabled={drugs.length < 2 || loading}
        >
          <Zap size={18} />
          {loading ? 'Checking...' : 'Check Interactions'}
        </button>
      </div>

      <div className="selected-list">
        {drugs.length === 0 ? (
          <p className="empty-message">
            No medications selected. Search and add medications above.
          </p>
        ) : (
          drugs.map(drug => (
            <div key={drug._id || drug.name} className="drug-tag">
              <div className="drug-tag-info">
                <span className="drug-tag-name">{drug.name}</span>
                {drug.brandNames?.[0] && (
                  <span className="drug-tag-brand">({drug.brandNames[0]})</span>
                )}
              </div>
              <button 
                className="drug-tag-remove"
                onClick={() => onRemove(drug._id || drug.name)}
                aria-label={`Remove ${drug.name}`}
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SelectedDrugs;
