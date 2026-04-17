'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import {
  ChevronRight,
  Home,
  SlidersHorizontal,
  X,
  PackageSearch,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { products, categories } from '@/lib/data';
import { useNavigationStore } from '@/store/useNavigationStore';
import { useLanguageStore } from '@/store/useAuthStore';
import ProductCard from '@/components/home/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'popular';

export default function ProductListPage() {
  const { navigate } = useNavigationStore();
  const { t } = useLanguageStore();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [isLoading, setIsLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.categoryId === activeCategory);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => {
          const priceA = a.isFlashSale && a.flashSalePrice ? a.flashSalePrice : a.price;
          const priceB = b.isFlashSale && b.flashSalePrice ? b.flashSalePrice : b.price;
          return priceA - priceB;
        });
        break;
      case 'price-desc':
        result.sort((a, b) => {
          const priceA = a.isFlashSale && a.flashSalePrice ? a.flashSalePrice : a.price;
          const priceB = b.isFlashSale && b.flashSalePrice ? b.flashSalePrice : b.price;
          return priceB - priceA;
        });
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'newest':
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return result;
  }, [activeCategory, sortBy]);

  const priceRange = useMemo(() => {
    if (filteredProducts.length === 0) return { min: 0, max: 0 };
    const prices = filteredProducts.map((p) =>
      p.isFlashSale && p.flashSalePrice ? p.flashSalePrice : p.price
    );
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [filteredProducts]);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'newest', label: t('filter.newest') },
    { value: 'price-asc', label: t('filter.priceLow') },
    { value: 'price-desc', label: t('filter.priceHigh') },
    { value: 'rating', label: t('filter.ratingTop') },
    { value: 'popular', label: t('filter.popular') },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink
                onClick={() => navigate('home')}
                className="flex cursor-pointer items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                <Home className="size-3.5" />
                {t('nav.home')}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronRight className="size-3.5" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <span className="text-sm font-medium text-foreground">
                {t('nav.products')}
              </span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t('nav.products')}
            </h1>
            {!isLoading && (
              <p className="mt-1 text-sm text-muted-foreground">
                Showing{' '}
                <span className="font-medium text-foreground">
                  {filteredProducts.length}
                </span>{' '}
                products
                {priceRange.max > 0 && (
                  <span className="ml-2">
                    (৳{priceRange.min} – ৳{priceRange.max})
                  </span>
                )}
              </p>
            )}
          </div>

          {/* Mobile Filter Button */}
          <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="lg:hidden">
                <SlidersHorizontal className="mr-2 size-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="max-h-[70vh] overflow-y-auto rounded-t-xl">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="mb-2 text-sm font-medium">Category</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant={activeCategory === 'all' ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => {
                        setActiveCategory('all');
                        setMobileFilterOpen(false);
                      }}
                    >
                      {t('filter.all')}
                    </Badge>
                    {categories.map((cat) => (
                      <Badge
                        key={cat.id}
                        variant={activeCategory === cat.id ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setMobileFilterOpen(false);
                        }}
                      >
                        {cat.name}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium">{t('filter.sortBy')}</p>
                  <Select
                    value={sortBy}
                    onValueChange={(v) => {
                      setSortBy(v as SortOption);
                      setMobileFilterOpen(false);
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Filter Bar */}
        <div className="mb-6 hidden items-center gap-4 lg:flex">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant={activeCategory === 'all' ? 'default' : 'outline'}
              className="cursor-pointer px-3 py-1 text-sm transition-colors hover:bg-primary/80 hover:text-primary-foreground"
              onClick={() => setActiveCategory('all')}
            >
              {t('filter.all')}
            </Badge>
            {categories.map((cat) => (
              <Badge
                key={cat.id}
                variant={activeCategory === cat.id ? 'default' : 'outline'}
                className={cn(
                  'cursor-pointer px-3 py-1 text-sm transition-colors',
                  activeCategory !== cat.id &&
                    'hover:bg-primary/10 hover:text-primary'
                )}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
              </Badge>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {t('filter.sortBy')}:
            </span>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filter Tags */}
        {activeCategory !== 'all' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 flex items-center gap-2"
          >
            <span className="text-sm text-muted-foreground">Active filters:</span>
            <Badge variant="secondary" className="gap-1">
              {categories.find((c) => c.id === activeCategory)?.name}
              <button
                onClick={() => setActiveCategory('all')}
                className="ml-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10"
              >
                <X className="size-3" />
              </button>
            </Badge>
          </motion.div>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-5 w-1/3" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[400px] flex-col items-center justify-center text-center"
          >
            <div className="mb-4 rounded-full bg-muted p-4">
              <PackageSearch className="size-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">{t('search.noResults')}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try changing or removing the applied filters
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setActiveCategory('all')}
            >
              Clear Filters
            </Button>
          </motion.div>
        ) : (
          <LayoutGroup>
            <motion.div
              layout
              className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        )}
      </div>
    </div>
  );
}
