'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Truck,
  ClipboardList,
  MapPin,
  Banknote,
  Smartphone,
  Shield,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { useNavigationStore } from '@/store/useNavigationStore';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';
import { zodResolver } from '@hookform/resolvers/zod';
import type { PaymentMethod } from '@/lib/types';

const addressSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\+880\d{10}$/, 'Enter a valid BD number (e.g., +8801712345678)'),
  street: z.string().min(5, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  district: z.string().min(2, 'District is required'),
  postalCode: z.string().optional(),
});

type AddressFormValues = z.infer<typeof addressSchema>;

const paymentMethods: {
  value: PaymentMethod;
  label: string;
  icon: React.ReactNode;
  description: string;
}[] = [
  {
    value: 'cod',
    label: 'Cash on Delivery',
    icon: <Banknote className="size-5" />,
    description: 'Pay when you receive your order',
  },
  {
    value: 'bkash',
    label: 'bKash',
    icon: <Smartphone className="size-5 text-pink-500" />,
    description: 'Pay via bKash mobile banking',
  },
  {
    value: 'nagad',
    label: 'Nagad',
    icon: <Smartphone className="size-5 text-orange-500" />,
    description: 'Pay via Nagad mobile banking',
  },
  {
    value: 'card',
    label: 'Credit/Debit Card',
    icon: <CreditCard className="size-5 text-blue-500" />,
    description: 'Visa, Mastercard, Amex',
  },
  {
    value: 'sslcommerz',
    label: 'SSLCommerz',
    icon: <Shield className="size-5 text-emerald-500" />,
    description: 'Secure payment gateway',
  },
];

const steps = [
  { id: 1, label: 'Address', icon: MapPin },
  { id: 2, label: 'Payment', icon: CreditCard },
  { id: 3, label: 'Confirm', icon: ClipboardList },
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const { navigate, goBack } = useNavigationStore();
  const { isAuthenticated } = useAuthStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addressForm = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: '',
      phone: '+880',
      street: '',
      city: '',
      district: '',
      postalCode: '',
    },
  });

  const subtotal = totalPrice();
  const shipping = subtotal >= 1500 ? 0 : 60;
  const total = subtotal + shipping;

  const handleAddressSubmit = (data: AddressFormValues) => {
    console.log('Address:', data);
    setCurrentStep(2);
  };

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setOrderPlaced(true);
    clearCart();
    toast.success('Order placed successfully!', {
      description: 'Your order MD-2026-006 has been confirmed.',
    });
    setTimeout(() => {
      navigate('profile');
    }, 2000);
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 rounded-full bg-muted p-4">
            <Truck className="size-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold">Your cart is empty</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Add some products to your cart before checkout
          </p>
          <Button className="mt-4" onClick={() => navigate('products')}>
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="mx-auto mb-4 flex size-20 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
            <Check className="size-10 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold">Order Placed!</h2>
          <p className="mt-2 text-muted-foreground">
            Thank you for your order. You will receive a confirmation soon.
          </p>
          <p className="mt-1 text-sm font-medium">Redirecting to your orders...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-background"
    >
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        {/* Back Button */}
        <button
          onClick={goBack}
          className="mb-6 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <h1 className="mb-8 text-2xl font-bold sm:text-3xl">Checkout</h1>

        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              return (
                <div key={step.id} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={cn(
                        'flex size-10 items-center justify-center rounded-full border-2 transition-all sm:size-12',
                        isCompleted
                          ? 'border-primary bg-primary text-primary-foreground'
                          : isActive
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-muted bg-background text-muted-foreground'
                      )}
                    >
                      {isCompleted ? (
                        <Check className="size-4 sm:size-5" />
                      ) : (
                        <Icon className="size-4 sm:size-5" />
                      )}
                    </div>
                    <span
                      className={cn(
                        'text-xs font-medium sm:text-sm',
                        isActive ? 'text-foreground' : 'text-muted-foreground'
                      )}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        'mx-2 h-0.5 flex-1 transition-colors',
                        currentStep > step.id ? 'bg-primary' : 'bg-muted'
                      )}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Shipping Address */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rounded-xl border bg-card p-6">
                <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
                  <MapPin className="size-5" />
                  Shipping Address
                </h2>

                <Form {...addressForm}>
                  <form
                    onSubmit={addressForm.handleSubmit(handleAddressSubmit)}
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={addressForm.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your full name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={addressForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="+8801712345678" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={addressForm.control}
                      name="street"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Street Address *</FormLabel>
                          <FormControl>
                            <Input placeholder="House, Road, Area" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={addressForm.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City *</FormLabel>
                            <FormControl>
                              <Input placeholder="Dhaka" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={addressForm.control}
                        name="district"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>District *</FormLabel>
                            <FormControl>
                              <Input placeholder="Dhaka" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={addressForm.control}
                      name="postalCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Postal Code (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="1205" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-end pt-4">
                      <Button type="submit" className="min-w-[140px]">
                        Continue to Payment
                        <ArrowRight className="ml-2 size-4" />
                      </Button>
                    </div>
                  </form>
                </Form>
              </div>
            </motion.div>
          )}

          {/* Step 2: Payment Method */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rounded-xl border bg-card p-6">
                <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
                  <CreditCard className="size-5" />
                  Payment Method
                </h2>

                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                  className="space-y-3"
                >
                  {paymentMethods.map((method) => (
                    <label
                      key={method.value}
                      className={cn(
                        'flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all',
                        paymentMethod === method.value
                          ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                          : 'border-input hover:border-primary/50'
                      )}
                    >
                      <RadioGroupItem value={method.value} />
                      <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                        {method.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{method.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {method.description}
                        </p>
                      </div>
                    </label>
                  ))}
                </RadioGroup>

                <div className="mt-6 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(1)}
                  >
                    <ArrowLeft className="mr-2 size-4" />
                    Back
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(3)}
                    className="min-w-[140px]"
                  >
                    Review Order
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Order Summary */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rounded-xl border bg-card p-6">
                <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
                  <ClipboardList className="size-5" />
                  Order Summary
                </h2>

                {/* Cart Items */}
                <div className="space-y-3">
                  {items.map((item) => {
                    const price =
                      item.product.isFlashSale && item.product.flashSalePrice
                        ? item.product.flashSalePrice
                        : item.product.price;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-lg bg-muted/50 p-3"
                      >
                        <div className="size-14 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={item.product.images[0]?.url}
                            alt={item.product.name}
                            className="size-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-medium">
                            {item.product.name}
                          </p>
                          {item.selectedVariant && (
                            <p className="text-xs text-muted-foreground">
                              {item.selectedVariant.value}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="text-sm font-semibold">
                          ৳{(price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <Separator className="my-4" />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">
                      ৳{subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span
                      className={cn(
                        'font-medium',
                        shipping === 0 && 'text-emerald-600'
                      )}
                    >
                      {shipping === 0 ? 'Free' : `৳${shipping}`}
                    </span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-lg font-bold text-primary">
                      ৳{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Payment Method Display */}
                <div className="mt-4 rounded-lg bg-muted/50 p-3">
                  <p className="text-xs text-muted-foreground">Payment Method</p>
                  <p className="text-sm font-medium">
                    {paymentMethods.find((m) => m.value === paymentMethod)?.label}
                  </p>
                </div>

                <div className="mt-6 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(2)}
                  >
                    <ArrowLeft className="mr-2 size-4" />
                    Back
                  </Button>
                  <Button
                    className="min-w-[140px]"
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="mr-2 size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Place Order
                        <Check className="ml-2 size-4" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
