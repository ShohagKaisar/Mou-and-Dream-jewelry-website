'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';
import { useLanguageStore } from '@/store/useAuthStore';
import { useNavigationStore } from '@/store/useNavigationStore';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function CategoryGrid() {
  const { language, t } = useLanguageStore();
  const navigate = useNavigationStore((s) => s.navigate);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sectionTitle = t('home.shopByCollection');

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-primary tracking-tight uppercase">
          {sectionTitle}
        </h2>
        <button
          onClick={() => navigate('products')}
          className="text-sm font-semibold text-primary hover:underline underline-offset-4"
        >
          {t('home.viewAll')} &rarr;
        </button>
      </div>

      {/* Mobile horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:hidden"
      >
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            language={language}
            onClick={() => navigate('products')}
          />
        ))}
      </div>

      {/* Desktop grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="hidden md:grid grid-cols-3 lg:grid-cols-6 gap-4"
      >
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            language={language}
            onClick={() => navigate('products')}
          />
        ))}
      </motion.div>
    </section>
  );
}

/* ---------- Sub-component ---------- */

function CategoryCard({
  category,
  language,
  onClick,
}: {
  category: (typeof categories)[number];
  language: string;
  onClick: () => void;
}) {
  const name = language === 'bn' ? category.nameBn : category.name;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        'relative flex-shrink-0 w-[140px] md:w-full aspect-square rounded-2xl overflow-hidden cursor-pointer group',
        'shadow-md hover:shadow-xl transition-shadow duration-300'
      )}
    >
      {/* Image */}
      <img
        src={category.image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <p className="text-white font-bold text-sm md:text-base leading-tight truncate">
          {name}
        </p>
        <p className="text-white/70 text-xs mt-0.5">
          {category.productCount} items
        </p>
      </div>
    </motion.div>
  );
}
