'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useLanguageStore } from '@/store/useAuthStore';
import { useNavigationStore } from '@/store/useNavigationStore';
import type { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { t, language } = useLanguageStore();
  const navigate = useNavigationStore((s) => s.navigate);
  const wishlisted = isInWishlist(product.id);

  // Price logic
  const salePrice =
    product.isFlashSale && product.flashSalePrice
      ? product.flashSalePrice
      : product.price;
  const discount =
    product.comparePrice && product.comparePrice > salePrice
      ? Math.round((1 - salePrice / product.comparePrice) * 100)
      : 0;

  const isBn = language === 'bn';
  const displayName = isBn && product.nameBn ? product.nameBn : product.name;
  const displayCategory = isBn && product.categoryBn ? product.categoryBn : product.category;

  const firstImage = product.images[0]?.url;
  const secondImage = product.images[1]?.url;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1, product.variants?.[0]);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem(product);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate('product-detail', product.id)}
      className={cn(
        'relative rounded-2xl border border-black/6 overflow-hidden bg-white cursor-pointer group',
        'transition-shadow duration-300 hover:shadow-lg'
      )}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <img
          src={isHovered && secondImage ? secondImage : firstImage}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          loading="lazy"
        />

        {/* Wishlist heart */}
        <button
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute top-2.5 left-2.5 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-200 hover:scale-110'
          )}
        >
          <Heart
            className={cn(
              'w-4.5 h-4.5 transition-colors',
              wishlisted
                ? 'fill-red-500 text-red-500'
                : 'text-gray-600'
            )}
          />
        </button>

        {/* Discount badge */}
        {discount > 0 && (
          <span className="absolute top-2.5 right-2.5 z-10 flex items-center px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-bold shadow-sm">
            {discount}% OFF
          </span>
        )}

        {/* NEW badge */}
        {product.isNew && !discount && (
          <span className="absolute top-2.5 right-2.5 z-10 flex items-center px-2 py-0.5 rounded-full bg-teal-500 text-white text-[11px] font-bold shadow-sm">
            NEW
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3 md:p-4 flex flex-col gap-1.5">
        {/* Category */}
        <p className="text-xs text-muted-foreground truncate">{displayCategory}</p>

        {/* Name */}
        <h3 className="text-sm font-semibold leading-snug line-clamp-2 text-foreground min-h-[2.5rem]">
          {displayName}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-3.5 h-3.5',
                  i < Math.round(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-gray-200 text-gray-200'
                )}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-0.5">
          <span className="text-base font-bold text-primary">
            ৳{salePrice.toLocaleString()}
          </span>
          {product.comparePrice && product.comparePrice > salePrice && (
            <span className="text-xs text-muted-foreground line-through">
              ৳{product.comparePrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={cn(
            'mt-2 w-full flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all duration-200',
            product.stock === 0
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.97]'
          )}
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? 'Out of Stock' : t('product.addToCart')}
        </button>
      </div>
    </motion.div>
  );
}
