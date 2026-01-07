import React from 'react';
import { X, AlertTriangle } from 'lucide-react';
import './InfoModal.css';

const InfoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">About This Tool</h3>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-description">
            This Drug Interaction Checker helps identify potential interactions 
            between medications. It provides clinically relevant information to 
            support medication safety decisions.
          </p>

          <div className="severity-list">
            <div className="severity-item">
              <div className="severity-color severe"></div>
              <div className="severity-info">
                <strong>Severe:</strong> Avoid combination, high risk of serious adverse effects
              </div>
            </div>
            <div className="severity-item">
              <div className="severity-color moderate"></div>
              <div className="severity-info">
                <strong>Moderate:</strong> Use with caution, monitor patient closely
              </div>
            </div>
            <div className="severity-item">
              <div className="severity-color mild"></div>
              <div className="severity-info">
                <strong>Mild:</strong> Minor interaction, be aware but usually safe
              </div>
            </div>
          </div>

          <div className="modal-disclaimer">
            <AlertTriangle size={20} />
            <div>
              <strong>Disclaimer:</strong> This tool is for educational and informational 
              purposes only. It is not intended to replace professional medical advice, 
              diagnosis, or treatment. Always consult a qualified healthcare professional 
              before making medication decisions.
            </div>
          </div>

          <div className="modal-features">
            <h4>Features</h4>
            <ul>
              <li>Search from 100+ common medications</li>
              <li>Check multiple drug interactions simultaneously</li>
              <li>Detailed mechanism and management information</li>
              <li>Evidence-based clinical references</li>
              <li>Severity-based color coding</li>
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <p>Built with ❤️ by Francium Lufwendo</p>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
