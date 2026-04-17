'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Heart,
  ShoppingCart,
  Zap,
  Truck,
  RotateCcw,
  Shield,
  Minus,
  Plus,
  ThumbsUp,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { products, sampleReviews } from '@/lib/data';
import type { ProductVariant } from '@/lib/types';
import { useNavigationStore } from '@/store/useNavigationStore';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useLanguageStore } from '@/store/useAuthStore';
import ProductCard from '@/components/home/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const sizeClass = size === 'sm' ? 'size-3.5' : 'size-5';
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            sizeClass,
            i < Math.floor(rating)
              ? 'fill-amber-400 text-amber-400'
              : i < rating
                ? 'fill-amber-400/50 text-amber-400'
                : 'fill-muted text-muted'
          )}
        />
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const { productDetailId, navigate, goBack } = useNavigationStore();
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { t } = useLanguageStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);

  const product = useMemo(
    () => products.find((p) => p.id === productDetailId),
    [productDetailId]
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Product not found</p>
          <Button variant="outline" className="mt-4" onClick={goBack}>
            <ArrowLeft className="mr-2 size-4" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const currentPrice =
    product.isFlashSale && product.flashSalePrice
      ? product.flashSalePrice
      : product.price;
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - currentPrice) / product.comparePrice) * 100)
    : 0;

  const activeVariant = selectedVariant || product.variants[0] || null;

  const handleAddToCart = () => {
    addItem(product, quantity, activeVariant || undefined);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, activeVariant || undefined);
    navigate('checkout');
  };

  const handleWishlist = () => {
    toggleItem(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={goBack}
          className="mb-6 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="aspect-square overflow-hidden rounded-2xl bg-muted"
            >
              <img
                src={product.images[selectedImageIndex]?.url}
                alt={product.images[selectedImageIndex]?.alt || product.name}
                className="size-full object-cover"
              />
            </motion.div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, index) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImageIndex(index)}
                    className={cn(
                      'relative size-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:size-20',
                      index === selectedImageIndex
                        ? 'border-primary ring-2 ring-primary/30'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    )}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            {/* Category Badge */}
            <Badge variant="secondary" className="text-xs font-medium">
              {product.category}
            </Badge>

            {/* Product Name */}
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <StarRating rating={product.rating} size="md" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold">৳{currentPrice}</span>
              {product.comparePrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ৳{product.comparePrice}
                  </span>
                  <Badge className="bg-emerald-500 text-white hover:bg-emerald-600">
                    -{discount}% OFF
                  </Badge>
                </>
              )}
            </div>

            {/* Flash Sale Badge */}
            {product.isFlashSale && product.flashSaleEnd && (
              <div className="flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 dark:bg-rose-950/30">
                <Zap className="size-4 fill-rose-500 text-rose-500" />
                <span className="text-sm font-medium text-rose-600 dark:text-rose-400">
                  Flash Sale ends soon!
                </span>
              </div>
            )}

            {/* Short Description */}
            <p className="text-sm leading-relaxed text-muted-foreground">
              {product.description.substring(0, 200)}...
            </p>

            <Separator />

            {/* Variant Selector */}
            {product.variants.length > 0 && (
              <div className="space-y-3">
                <p className="text-sm font-medium">
                  {t('product.selectVariant')}: {product.variants[0].name}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={cn(
                        'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                        (activeVariant?.id === variant.id)
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-input bg-background hover:border-primary hover:bg-primary/5'
                      )}
                    >
                      {variant.value}
                      <span className="ml-2 text-xs opacity-70">
                        ({variant.stock})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-3">
              <p className="text-sm font-medium">Quantity</p>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="min-w-[2rem] text-center text-lg font-semibold">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9"
                  onClick={() =>
                    setQuantity((q) => Math.min(activeVariant?.stock ?? product.stock, q + 1))
                  }
                  disabled={quantity >= (activeVariant?.stock ?? product.stock)}
                >
                  <Plus className="size-4" />
                </Button>
                <span className="text-sm text-muted-foreground">
                  {activeVariant?.stock ?? product.stock} available
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="mr-2 size-5" />
                {t('product.addToCart')}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                {t('product.buyNow')}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-3"
                onClick={handleWishlist}
              >
                <Heart
                  className={cn(
                    'size-5',
                    isInWishlist(product.id) && 'fill-rose-500 text-rose-500'
                  )}
                />
              </Button>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  'size-2.5 rounded-full',
                  product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'
                )}
              />
              <span
                className={cn(
                  'text-sm font-medium',
                  product.stock > 0 ? 'text-emerald-600' : 'text-red-600'
                )}
              >
                {product.stock > 0 ? t('product.inStock') : t('product.outOfStock')}
              </span>
            </div>

            <Separator />

            {/* Shipping & Policies */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Truck className="size-5 text-muted-foreground" />
                <span>Free shipping on orders over ৳1,500</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw className="size-5 text-muted-foreground" />
                <span>7-day easy return policy</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="size-5 text-muted-foreground" />
                <span>100% authentic products guaranteed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-12"
        >
          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description">
                {t('product.description')}
              </TabsTrigger>
              <TabsTrigger value="reviews">
                {t('product.reviews')} ({product.reviewCount})
              </TabsTrigger>
              <TabsTrigger value="shipping">Shipping</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div className="space-y-6">
                {sampleReviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-xl border bg-card p-4 sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <Avatar className="size-10">
                        <AvatarImage
                          src={review.userAvatar}
                          alt={review.userName}
                        />
                        <AvatarFallback>
                          {review.userName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold">
                              {review.userName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(review.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                          <StarRating rating={review.rating} />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {review.comment}
                        </p>
                        <button className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
                          <ThumbsUp className="size-3.5" />
                          Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="shipping" className="mt-6">
              <div className="rounded-xl border bg-card p-6 space-y-4">
                <h3 className="font-semibold">Shipping Information</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <Truck className="size-5" />
                    <span>Standard delivery: 3-5 business days</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="size-5" />
                    <span>Express delivery: 1-2 business days (৳120)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Truck className="size-5" />
                    <span>
                      Free standard shipping on orders over ৳1,500
                    </span>
                  </div>
                </div>
                <Separator />
                <h3 className="font-semibold">Return Policy</h3>
                <p className="text-sm text-muted-foreground">
                  We offer a 7-day return policy for unused and unopened
                  products. Items must be in their original packaging. To
                  initiate a return, please contact our customer service team.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-12"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold sm:text-2xl">
                {t('product.related')}
              </h2>
              <button
                onClick={() => navigate('products')}
                className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t('home.viewAll')}
                <ChevronRight className="size-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
