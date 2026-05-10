"use client";

import React, { useState, useRef, useEffect } from 'react';

interface Option {
  label: string;
  id?: string;
  value?: string;
}

interface SearchableDropdownProps {
  options: Option[];
  placeholder?: string;
  value?: string | null;
  onChange?: (value: string) => void;
  defaultValue?: string;
  onSelect?: (value: string) => void;
  className?: string;
}

export function SearchableDropdown({ 
  options, 
  placeholder = "Pilih...", 
  value, 
  onChange,
  defaultValue,
  onSelect,
  className
}: SearchableDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const getOptionValue = (option: Option) => option.id ?? option.value ?? "";
  const selectedValue = value ?? defaultValue ?? null;
  const selectedOption = options.find((opt) => getOptionValue(opt) === selectedValue) || null;

  const filteredOptions = options.filter(opt => 
    opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    getOptionValue(opt).toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: Option) => {
    setIsOpen(false);
    setSearchTerm("");
    const optionValue = getOptionValue(option);
    if (onChange) onChange(optionValue);
    if (onSelect) onSelect(optionValue);
  };

  const handleDropdownWheelCapture = (event: React.WheelEvent<HTMLDivElement>) => {
    // Prevent wheel events from bubbling to parent modal/page scroll.
    event.stopPropagation();
  };

  return (
    <div ref={dropdownRef} className={`custom-dropdown-container ${className || ""}`}>
      <div 
        className={`custom-dropdown-trigger ${isOpen ? "active" : ""}`} 
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={selectedOption ? "text-selected" : "text-placeholder"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg 
          width="14" 
          height="14" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="dropdown-arrow"
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </div>

      {isOpen && (
        <div className="custom-dropdown-content animate-in">
          <div className="dropdown-search-wrapper" style={{ background: "transparent" }}>
            <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <input 
              type="text"
              className="dropdown-search-input"
              placeholder="Cari batch..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                height: "40px",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                background: "var(--bg-pill)",
                padding: "0 1rem 0 2.5rem",
                color: "var(--text-main)",
                fontSize: "0.9rem",
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            />
          </div>
          <div
            className="dropdown-options-list"
            role="listbox"
            onWheelCapture={handleDropdownWheelCapture}
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt, index) => {
                const optionValue = getOptionValue(opt);
                const optionKey = optionValue ? `${optionValue}-${index}` : `${opt.label}-${index}`;
                return (
                <div 
                  key={optionKey}
                  className={`dropdown-option ${selectedValue === optionValue ? "selected" : ""}`}
                  onClick={() => handleSelect(opt)}
                  role="option"
                  aria-selected={selectedValue === optionValue}
                >
                  <div className="option-content">
                    <span className="option-label">{opt.label}</span>
                  </div>
                  {selectedValue === optionValue && (
                    <div className="selected-indicator">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                  )}
                </div>
              )})
            ) : (
              <div className="dropdown-no-results">
                Batch tidak ditemukan
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
