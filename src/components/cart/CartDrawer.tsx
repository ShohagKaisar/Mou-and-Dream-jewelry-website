'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { useNavigationStore } from '@/store/useNavigationStore';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalPrice,
    totalItems,
    clearCart,
  } = useCartStore();
  const { navigate } = useNavigationStore();

  const subtotal = totalPrice();
  const shipping = subtotal >= 1500 ? 0 : 60;
  const total = subtotal + shipping;

  const getItemPrice = (item: (typeof items)[0]) => {
    return item.product.isFlashSale && item.product.flashSalePrice
      ? item.product.flashSalePrice
      : item.product.price;
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="flex w-full flex-col sm:max-w-md"
      >
        {/* Header */}
        <SheetHeader className="shrink-0">
          <SheetTitle className="flex items-center gap-2 text-lg">
            <ShoppingBag className="size-5" />
            Shopping Cart
            {totalItems() > 0 && (
              <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                {totalItems()}
              </span>
            )}
          </SheetTitle>
          <SheetDescription>
            {totalItems() > 0
              ? `${totalItems()} item${totalItems() > 1 ? 's' : ''} in your cart`
              : 'Your cart is empty'}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          /* Empty State */
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4">
            <div className="rounded-full bg-muted p-6">
              <ShoppingBag className="size-12 text-muted-foreground" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold">Your cart is empty</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Looks like you haven&apos;t added anything yet
              </p>
            </div>
            <Button
              className="mt-2"
              onClick={() => {
                closeCart();
                navigate('products');
              }}
            >
              <ArrowRight className="mr-2 size-4" />
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <ScrollArea className="flex-1 px-1">
              <AnimatePresence mode="popLayout">
                {items.map((item) => {
                  const price = getItemPrice(item);
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mb-3"
                    >
                      <div className="flex gap-3 rounded-xl border bg-card p-3">
                        {/* Product Image */}
                        <div
                          className="size-20 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg bg-muted"
                          onClick={() => {
                            closeCart();
                            navigate('product-detail', item.product.id);
                          }}
                        >
                          <img
                            src={item.product.images[0]?.url}
                            alt={item.product.name}
                            className="size-full object-cover"
                          />
                        </div>

                        {/* Item Details */}
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div className="min-w-0">
                            <h4 className="truncate text-sm font-semibold leading-tight">
                              {item.product.name}
                            </h4>
                            {item.selectedVariant && (
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                {item.selectedVariant.name}:{' '}
                                {item.selectedVariant.value}
                              </p>
                            )}
                            <p className="mt-1 text-sm font-bold">
                              ৳{price * item.quantity}
                            </p>
                          </div>

                          <div className="flex items-center justify-between">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity - 1)
                                }
                                className="flex size-7 items-center justify-center rounded-md border transition-colors hover:bg-muted"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="size-3" />
                              </button>
                              <span className="min-w-[1.5rem] text-center text-sm font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity + 1)
                                }
                                className="flex size-7 items-center justify-center rounded-md border transition-colors hover:bg-muted"
                              >
                                <Plus className="size-3" />
                              </button>
                            </div>

                            {/* Remove Button */}
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/30"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </ScrollArea>

            {/* Order Summary (Sticky Bottom) */}
            <SheetFooter className="shrink-0 space-y-0 border-t bg-background pt-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">৳{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={cn('font-medium', shipping === 0 && 'text-emerald-600')}>
                    {shipping === 0 ? 'Free' : `৳${shipping}`}
                  </span>
                </div>
                {subtotal > 0 && subtotal < 1500 && (
                  <p className="text-xs text-muted-foreground">
                    Add ৳{(1500 - subtotal).toLocaleString()} more for free shipping
                  </p>
                )}
                <Separator className="my-2" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-lg font-bold">৳{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    closeCart();
                    navigate('products');
                  }}
                >
                  Continue Shopping
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    closeCart();
                    navigate('checkout');
                  }}
                >
                  Checkout
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
