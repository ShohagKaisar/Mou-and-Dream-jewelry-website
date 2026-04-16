'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { products } from '@/lib/data';
import { useLanguageStore } from '@/store/useAuthStore';
import { useNavigationStore } from '@/store/useNavigationStore';
import type { Product } from '@/lib/types';
import ProductCard from './ProductCard';

// Target: end of current month
function getTargetDate(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
}

function useCountdown(target: Date) {
  const [diff, setDiff] = useState(target.getTime() - Date.now());

  useEffect(() => {
    setDiff(target.getTime() - Date.now());
    const id = setInterval(() => {
      const d = target.getTime() - Date.now();
      if (d <= 0) {
        clearInterval(id);
        setDiff(0);
      } else {
        setDiff(d);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isExpired: diff <= 0,
  };
}

export default function FlashSale() {
  const flashProducts = products.filter((p) => p.isFlashSale);
  const { t } = useLanguageStore();
  const navigate = useNavigationStore((s) => s.navigate);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const target = getTargetDate();
  const { hours, minutes, seconds } = useCountdown(target);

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

  if (!flashProducts.length) return null;

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500 text-white">
            <Zap className="w-5 h-5" />
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-emerald-600 tracking-tight uppercase">
            {t('home.flashSale')}
          </h2>
        </div>

        {/* Timer */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="flex items-center gap-2"
        >
          <Clock className="w-4 h-4 text-emerald-500" />
          <div className="flex items-center gap-1">
            {[
              { value: hours, label: 'h' },
              { value: minutes, label: 'm' },
              { value: seconds, label: 's' },
            ].map((unit) => (
              <span
                key={unit.label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-500 text-white text-sm font-bold tabular-nums"
              >
                {unit.value}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Urgency text */}
      <div className="flex items-center gap-2 mb-5">
        <Flame className="w-4 h-4 text-orange-500" />
        <p className="text-sm font-medium text-orange-600 animate-flash-pulse">
          Hurry up! Deals end soon
        </p>
      </div>

      {/* Scroll arrows + heading row for mobile */}
      <div className="flex items-center justify-end gap-2 mb-3 md:hidden">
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

      {/* Mobile horizontal scroll */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:hidden"
      >
        {flashProducts.map((p) => (
          <div key={p.id} className="flex-shrink-0 w-[170px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {/* Desktop grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4">
        {flashProducts.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.45 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>

      {/* View all */}
      <div className="mt-6 text-center">
        <button
          onClick={() => navigate('products')}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 active:scale-[0.97] transition-all"
        >
          {t('home.viewAll')} &rarr;
        </button>
      </div>
    </section>
  );
}
