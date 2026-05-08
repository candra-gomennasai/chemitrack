import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'accent' | 'glass';
  style?: React.CSSProperties;
}

/**
 * Card Component
 * A fundamental UI block for the bento-grid layout.
 * Supports different visual variants to maintain design hierarchy.
 */
export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  variant = 'default',
  style 
}) => {
  const variantClass = `card-${variant}`;
  
  return (
    <div 
      className={`card ${variantClass} ${className}`} 
      style={style}
    >
      {children}
    </div>
  );
};
