'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TextReveal from '@/components/animations/TextReveal';
import { useLanguage } from '@/lib/i18n';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageBanner({ title, breadcrumbs }: PageBannerProps) {
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative bg-[#033F2D] text-white py-16 sm:py-24 overflow-hidden border-b border-white/10 text-center">
      {/* Decorative background glow */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#c7f26809,transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="mb-4">
          <TextReveal
            as="h1"
            text={title}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight"
          />
        </div>

        {/* Breadcrumb nav */}
        <nav
          className="inline-flex items-center gap-2 text-sm text-white/80 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm"
        >
          <Link href="/" className="hover:text-[#C7F268] transition-colors font-medium">
            {t.breadcrumbHome}
          </Link>
          {breadcrumbs.map((bc, idx) => (
            <div key={idx} className="flex items-center gap-2">
              {isRTL ? (
                <ChevronLeft className="w-3.5 h-3.5 text-[#C7F268]" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-[#C7F268]" />
              )}
              {bc.href ? (
                <Link href={bc.href} className="hover:text-[#C7F268] transition-colors font-medium">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-[#C7F268] font-bold">{bc.label}</span>
              )}
            </div>
          ))}
        </nav>
      </div>
    </section>
  );
}
