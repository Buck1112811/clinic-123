'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  label?: string;
  id?: string;
  required?: boolean;
  min?: string;
}

export default function DatePicker({ 
  value, 
  onChange, 
  label, 
  id = 'date', 
  required = false,
  min 
}: DatePickerProps) {
  return (
    <div className="relative">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-neutral-700 mb-1">
          {label} {required && '*'}
        </label>
      )}
      <div className="relative">
        <input
          type="date"
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          min={min}
          required={required}
          className="w-full px-4 py-2.5 pl-10 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
        />
        <svg 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 pointer-events-none"
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    </div>
  );
}

