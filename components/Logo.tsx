'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showText?: boolean;
}

export default function Logo({
  variant = 'light',
  className = '',
  showText = true,
}: LogoProps) {
  const isLight = variant === 'light';
  const { locale, isRTL } = useLanguage();

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      {/* Official Emblem / Logo Photo */}
      <div className="relative w-8 h-8 xs:w-9 xs:h-9 sm:w-11 sm:h-11 shrink-0 rounded-lg sm:rounded-xl overflow-hidden shadow-md border border-[#C7F268]/50 bg-[#033F2D]">
        <Image
          src="https://res.cloudinary.com/uo5au5jj/image/upload/v1791594638/WhatsApp_Image_2026-09-23_at_1.14.29_AM.jpg"
          alt={locale === 'en' ? 'Technical Specialized Center Egypt' : 'المركز الفني المتخصص'}
          fill
          sizes="44px"
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className={`flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
          <span
            className={`font-black tracking-tight leading-tight text-[11px] xs:text-xs sm:text-base ${
              isLight ? 'text-white' : 'text-[#033F2D]'
            }`}
          >
            {locale === 'en' ? 'Technical Specialized Center' : 'المركز الفني المتخصص'}
          </span>
          <span
            className={`text-[9px] xs:text-[10px] sm:text-xs font-extrabold leading-tight tracking-wide ${
              isLight ? 'text-[#C7F268]' : 'text-[#059669]'
            }`}
          >
            {locale === 'en' ? 'Center Pest Control • Egypt' : 'Center Pest Control • لمكافحة الحشرات'}
          </span>
        </div>
      )}
    </div>
  );
}
