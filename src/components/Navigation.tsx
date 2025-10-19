'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/contexts';
import LanguageToggle from './LanguageToggle';

export default function Navigation() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-neutral-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center"
            >
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </motion.div>
            <span className="text-xl font-bold text-neutral-900">
              MediBook
            </span>
          </Link>

          {/* Navigation Links */}
          {!isAdmin && (
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className={`text-sm font-medium transition-colors ${
                  pathname === '/' 
                    ? 'text-primary-600' 
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {t.nav.home}
              </Link>
              <Link
                href="/admin"
                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                {t.nav.adminLogin}
              </Link>
            </div>
          )}

          {/* Language Toggle */}
          <div className="flex items-center">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}

