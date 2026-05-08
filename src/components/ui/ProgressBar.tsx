import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  subLabel?: string;
  showValue?: boolean;
}

/**
 * ProgressBar Component
 * Visualizes completion or usage metrics.
 * Built with accessibility in mind (role="progressbar").
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  value, 
  max = 100, 
  label, 
  subLabel,
  showValue = true
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  return (
    <div className="progress-container">
      {(label || showValue) && (
        <div className="progress-header">
          {label && <span className="progress-label">{label}</span>}
          {showValue && <span className="progress-value">{percentage}%</span>}
        </div>
      )}
      <div 
        className="progress-track" 
        role="progressbar" 
        aria-valuenow={value} 
        aria-valuemin={0} 
        aria-valuemax={max}
      >
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      {subLabel && <div className="progress-sublabel">{subLabel}</div>}
    </div>
  );
};
