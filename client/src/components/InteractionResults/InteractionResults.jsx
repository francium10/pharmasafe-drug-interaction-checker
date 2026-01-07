import React from 'react';
import { 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  CheckCircle,
  Dna,
  ClipboardCheck,
  BookOpen,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import './InteractionResults.css';

const SummaryCard = ({ severity, count, icon: Icon, label }) => {
  const colors = {
    severe: { bg: '#FEF2F2', border: '#DC2626', text: '#DC2626', iconBg: '#FEE2E2' },
    moderate: { bg: '#FFFBEB', border: '#F59E0B', text: '#D97706', iconBg: '#FEF3C7' },
    mild: { bg: '#ECFDF5', border: '#10B981', text: '#059669', iconBg: '#D1FAE5' }
  };

  const color = colors[severity];

  return (
    <div className="summary-card" style={{ 
      backgroundColor: color.bg,
      borderLeftColor: color.border 
    }}>
      <div className="summary-content">
        <p className="summary-label">{label}</p>
        <p className="summary-count" style={{ color: color.text }}>{count}</p>
      </div>
      <div className="summary-icon" style={{ backgroundColor: color.iconBg }}>
        <Icon size={24} style={{ color: color.text }} />
      </div>
    </div>
  );
};

const InteractionCard = ({ interaction }) => {
  const [expanded, setExpanded] = React.useState(true);

  const severityConfig = {
    severe: {
      bg: '#FEF2F2',
      border: '#FECACA',
      icon: AlertTriangle,
      iconBg: '#FEE2E2',
      iconColor: '#DC2626',
      badge: '#FEE2E2',
      badgeText: '#991B1B'
    },
    moderate: {
      bg: '#FFFBEB',
      border: '#FDE68A',
      icon: AlertCircle,
      iconBg: '#FEF3C7',
      iconColor: '#D97706',
      badge: '#FEF3C7',
      badgeText: '#92400E'
    },
    mild: {
      bg: '#ECFDF5',
      border: '#A7F3D0',
      icon: Info,
      iconBg: '#D1FAE5',
      iconColor: '#059669',
      badge: '#D1FAE5',
      badgeText: '#065F46'
    }
  };

  const config = severityConfig[interaction.severity];
  const Icon = config.icon;

  const drug1Name = interaction.drug1?.name || interaction.drug1Name;
  const drug2Name = interaction.drug2?.name || interaction.drug2Name;

  return (
    <div 
      className="interaction-card"
      style={{ 
        backgroundColor: config.bg,
        borderColor: config.border
      }}
    >
      <div className="interaction-header" onClick={() => setExpanded(!expanded)}>
        <div className="interaction-header-left">
          <div className="interaction-icon" style={{ backgroundColor: config.iconBg }}>
            <Icon size={24} style={{ color: config.iconColor }} />
          </div>
          <div className="interaction-drugs">
            <h3 className="interaction-title">
              {drug1Name}
              <span className="drug-separator">+</span>
              {drug2Name}
            </h3>
            <span 
              className="severity-badge"
              style={{ 
                backgroundColor: config.badge,
                color: config.badgeText
              }}
            >
              {interaction.severity}
            </span>
          </div>
        </div>
        <button className="expand-btn">
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      {expanded && (
        <div className="interaction-body">
          <p className="interaction-description">{interaction.description}</p>

          <div className="interaction-details">
            <div className="detail-box">
              <h4 className="detail-title">
                <Dna size={18} className="detail-icon purple" />
                Mechanism
              </h4>
              <p className="detail-text">{interaction.mechanism}</p>
            </div>

            <div className="detail-box">
              <h4 className="detail-title">
                <ClipboardCheck size={18} className="detail-icon blue" />
                Management
              </h4>
              <p className="detail-text">{interaction.management}</p>
            </div>
          </div>

          {interaction.references && interaction.references.length > 0 && (
            <div className="interaction-references">
              <span className="references-label">
                <BookOpen size={14} />
                References:
              </span>
              {interaction.references.map((ref, idx) => (
                <span key={idx} className="reference-tag">
                  {ref.source || ref}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const InteractionResults = ({ interactions, summary, checked }) => {
  if (!checked) return null;

  const hasInteractions = interactions && interactions.length > 0;

  return (
    <div className="interaction-results">
      {/* Summary Cards */}
      <div className="summary-grid">
        <SummaryCard 
          severity="severe"
          count={summary.severe}
          icon={AlertTriangle}
          label="Severe Interactions"
        />
        <SummaryCard 
          severity="moderate"
          count={summary.moderate}
          icon={AlertCircle}
          label="Moderate Interactions"
        />
        <SummaryCard 
          severity="mild"
          count={summary.mild}
          icon={Info}
          label="Mild Interactions"
        />
      </div>

      {/* Interaction Cards or No Interactions Message */}
      {hasInteractions ? (
        <div className="interactions-list">
          {interactions.map((interaction, index) => (
            <InteractionCard key={interaction._id || index} interaction={interaction} />
          ))}
        </div>
      ) : (
        <div className="no-interactions">
          <div className="no-interactions-icon">
            <CheckCircle size={48} />
          </div>
          <h3 className="no-interactions-title">No Known Interactions Found</h3>
          <p className="no-interactions-text">
            The selected medications don't have any known interactions in our database. 
            However, always consult with a healthcare professional before making medication decisions.
          </p>
        </div>
      )}
    </div>
  );
};

export default InteractionResults;
