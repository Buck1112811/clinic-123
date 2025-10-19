'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/contexts';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative inline-flex items-center bg-neutral-100 rounded-full p-1">
      <motion.div
        className="absolute top-1 bottom-1 bg-white rounded-full shadow-sm"
        initial={false}
        animate={{
          left: language === 'en' ? 4 : '50%',
          right: language === 'en' ? '50%' : 4,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
      <button
        onClick={() => setLanguage('en')}
        className={`relative z-10 px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
          language === 'en' ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
        }`}
        aria-label="Switch to English"
        aria-pressed={language === 'en'}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('ja')}
        className={`relative z-10 px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
          language === 'ja' ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'
        }`}
        aria-label="Switch to Japanese"
        aria-pressed={language === 'ja'}
      >
        日本語
      </button>
    </div>
  );
}

