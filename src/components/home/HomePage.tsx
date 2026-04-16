'use client';

import { products } from '@/lib/data';
import { useLanguageStore } from '@/store/useAuthStore';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import HeroSlider from './HeroSlider';
import CategoryGrid from './CategoryGrid';
import ProductSection from './ProductSection';
import FlashSale from './FlashSale';

export default function HomePage() {
  const { t } = useLanguageStore();

  const featured = products.filter((p) => p.isFeatured);
  const trending = products.filter((p) => p.isTrending);
  const newArrivals = products.filter((p) => p.isNew);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <HeroSlider />

      {/* Shop by Collection — white */}
      <CategoryGrid />

      {/* Featured Products — light blue */}
      <div className="bg-[#E1EDF5]/50">
        <ProductSection title={t('home.featured')} products={featured} />
      </div>

      {/* Flash Sale — white */}
      <FlashSale />

      {/* Trending Now — light blue */}
      <div className="bg-[#E1EDF5]/50">
        <ProductSection title={t('home.trending')} products={trending} />
      </div>

      {/* New Arrivals — white */}
      <ProductSection title={t('home.newArrivals')} products={newArrivals} />

      {/* FAQ — light blue */}
      <section className="bg-[#E1EDF5]/50 py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-extrabold text-primary tracking-tight uppercase mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="shipping">
              <AccordionTrigger className="text-sm md:text-base font-semibold">
                How long does delivery take?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                We deliver across Bangladesh within 2–5 business days. Dhaka city
                deliveries are typically completed within 1–2 days. Remote areas may
                take slightly longer. You can track your order in real time from your
                account dashboard.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="returns">
              <AccordionTrigger className="text-sm md:text-base font-semibold">
                What is your return &amp; refund policy?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                We offer a 7-day return policy for all unused and unopened products
                in their original packaging. Simply contact our support team and we
                will arrange a hassle-free pickup. Refunds are processed within 3–5
                business days after we receive the returned item.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="payment">
              <AccordionTrigger className="text-sm md:text-base font-semibold">
                What payment methods do you accept?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                We accept Cash on Delivery (COD), bKash, Nagad, SSLCommerz, and all
                major credit/debit cards (Visa, Mastercard). All online payments are
                secured with industry-standard encryption.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="authenticity">
              <AccordionTrigger className="text-sm md:text-base font-semibold">
                Are all products authentic?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Absolutely. Mou &amp; Dream is committed to selling only 100% genuine
                products. We source directly from brands and authorized distributors.
                Every product comes with an authenticity guarantee — if you ever have
                doubts, reach out to us for verification.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </main>
  );
}
