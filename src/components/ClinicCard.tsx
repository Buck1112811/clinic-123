'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clinic } from '@/lib/types';
import { useLanguage } from '@/lib/contexts';

interface ClinicCardProps {
  clinic: Clinic;
  availableSlots?: number;
}

export default function ClinicCard({ clinic, availableSlots = 0 }: ClinicCardProps) {
  const { language, t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-shadow overflow-hidden"
    >
      {/* Clinic Image Placeholder */}
      <div className="h-48 bg-gradient-soft from-primary-100 to-primary-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-300/20 to-transparent" />
        {availableSlots > 0 && (
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium text-primary-600">
            {availableSlots} {t.clinics.availableSlots}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-neutral-900 mb-2">
          {language === 'ja' ? clinic.nameJa : clinic.name}
        </h3>
        
        <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
          {language === 'ja' ? clinic.descriptionJa : clinic.description}
        </p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-2 mb-4">
          {(language === 'ja' ? clinic.specialtiesJa : clinic.specialties).slice(0, 3).map((specialty, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-full"
            >
              {specialty}
            </span>
          ))}
        </div>

        {/* Address */}
        <p className="text-neutral-500 text-sm mb-4 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {language === 'ja' ? clinic.addressJa : clinic.address}
        </p>

        {/* View Details Button */}
        <Link href={`/clinics/${clinic.id}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 px-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-sm"
          >
            {t.clinics.viewDetails}
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}

