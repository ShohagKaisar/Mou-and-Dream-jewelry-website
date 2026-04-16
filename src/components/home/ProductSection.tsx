'use client';

import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguageStore } from '@/store/useAuthStore';
import { useNavigationStore } from '@/store/useNavigationStore';
import type { Product } from '@/lib/types';
import ProductCard from './ProductCard';

interface ProductSectionProps {
  title: string;
  products: Product[];
  viewAll?: boolean;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function ProductSection({
  title,
  products,
  viewAll = true,
}: ProductSectionProps) {
  const { t } = useLanguageStore();
  const navigate = useNavigationStore((s) => s.navigate);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.7;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
    setTimeout(checkScroll, 350);
  };

  if (!products.length) return null;

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-extrabold text-primary tracking-tight uppercase">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          {viewAll && (
            <button
              onClick={() => navigate('products')}
              className="hidden sm:inline-flex text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              {t('home.viewAll')} &rarr;
            </button>
          )}
          {/* Scroll arrows (always visible, useful on mobile) */}
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className={cn(
              'flex items-center justify-center w-8 h-8 rounded-full border border-border bg-white text-foreground transition-colors hover:bg-muted',
              !canScrollLeft && 'opacity-40 pointer-events-none'
            )}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className={cn(
              'flex items-center justify-center w-8 h-8 rounded-full border border-border bg-white text-foreground transition-colors hover:bg-muted',
              !canScrollRight && 'opacity-40 pointer-events-none'
            )}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile horizontal scroll */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:hidden"
      >
        {products.map((p) => (
          <div key={p.id} className="flex-shrink-0 w-[170px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {/* Desktop grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {products.map((p) => (
          <motion.div key={p.id} variants={itemVariants}>
            <ProductCard product={p} />
          </motion.div>
        ))}
      </motion.div>

      {/* View All on mobile */}
      {viewAll && (
        <button
          onClick={() => navigate('products')}
          className="sm:hidden mt-4 w-full py-2.5 rounded-lg border border-border text-sm font-semibold text-primary hover:bg-muted transition-colors"
        >
          {t('home.viewAll')} &rarr;
        </button>
      )}
    </section>
  );
}
