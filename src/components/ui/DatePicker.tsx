"use client";

import React, { forwardRef } from 'react';
import ReactDatePicker from 'react-datepicker';
import { getYear, getMonth } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 16 }, (_, i) => currentYear - 10 + i);

interface DatePickerProps {
  value?: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
}

const CustomInput = forwardRef<HTMLButtonElement, { value?: string; onClick?: () => void; placeholder?: string }>(
  ({ value, onClick, placeholder }, ref) => (
    <button
      type="button"
      className="luxury-date-btn"
      onClick={onClick}
      ref={ref}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5, flexShrink: 0 }}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
      <span style={{ color: value ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: value ? 600 : 400 }}>
        {value || placeholder || 'Pilih tanggal...'}
      </span>
    </button>
  )
);
CustomInput.displayName = 'CustomInput';

export function DatePicker({ value, onChange, placeholder, minDate, maxDate }: DatePickerProps) {
  return (
    <div className="luxury-datepicker-wrapper">
      <ReactDatePicker
        selected={value}
        onChange={onChange}
        dateFormat="dd MMM yyyy"
        placeholderText={placeholder}
        minDate={minDate}
        maxDate={maxDate}
        customInput={<CustomInput placeholder={placeholder} />}
        renderCustomHeader={({
          date,
          changeYear,
          changeMonth,
          decreaseMonth,
          increaseMonth,
          prevMonthButtonDisabled,
          nextMonthButtonDisabled,
        }) => (
          <div className="dp-custom-header">
            <button
              onClick={decreaseMonth}
              disabled={prevMonthButtonDisabled}
              className="dp-nav-btn"
              type="button"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>

            <div className="dp-selects">
              <select
                className="dp-select"
                value={getMonth(date)}
                onChange={({ target: { value } }) => changeMonth(Number(value))}
              >
                {MONTHS_ID.map((month, idx) => (
                  <option key={month} value={idx}>{month}</option>
                ))}
              </select>

              <select
                className="dp-select"
                value={getYear(date)}
                onChange={({ target: { value } }) => changeYear(Number(value))}
              >
                {YEARS.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <button
              onClick={increaseMonth}
              disabled={nextMonthButtonDisabled}
              className="dp-nav-btn"
              type="button"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        )}
        popperPlacement="bottom-start"
        popperProps={{ strategy: "fixed" }}
        popperClassName="datepicker-popper"
      />
    </div>
  );
}
