'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useNavigationStore } from '@/store/useNavigationStore';
import { useLanguageStore } from '@/store/useAuthStore';
import type { PageRoute } from '@/lib/types';
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Phone,
  Mail,
  MapPin,
  Heart,
} from 'lucide-react';

// ---- Footer link data ----
interface FooterLink {
  label: string;
  labelBn: string;
  page?: PageRoute;
  href?: string;
}

const quickLinks: FooterLink[] = [
  { label: 'Home', labelBn: 'হোম', page: 'home' },
  { label: 'All Products', labelBn: 'সকল পণ্য', page: 'products' },
  { label: 'Flash Sale', labelBn: 'ফ্ল্যাশ সেল', page: 'products' },
  { label: 'New Arrivals', labelBn: 'নতুন পণ্য', page: 'products' },
];

const serviceLinks: FooterLink[] = [
  { label: 'Privacy Policy', labelBn: 'গোপনীয়তা নীতি', href: '#' },
  { label: 'Terms of Service', labelBn: 'সেবার শর্তাবলী', href: '#' },
  { label: 'Refund Policy', labelBn: 'ফেরত নীতি', href: '#' },
  { label: 'Shipping Policy', labelBn: 'শিপিং নীতি', href: '#' },
];

const categoryLinks: FooterLink[] = [
  { label: 'Skincare', labelBn: 'স্কিনকেয়া', href: '#' },
  { label: 'Haircare', labelBn: 'হেয়ারকেয়া', href: '#' },
  { label: 'Makeup', labelBn: 'মেকআপ', href: '#' },
  { label: 'Fragrance', labelBn: 'ফ্র্যাগ্র্যান্স', href: '#' },
  { label: 'Body Care', labelBn: 'বডি কেয়া', href: '#' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

// ---- Clickable footer link ----
function FooterLinkItem({
  link,
  language,
}: {
  link: FooterLink;
  language: 'en' | 'bn';
}) {
  const navigate = useNavigationStore((s) => s.navigate);

  const handleClick = () => {
    if (link.page) {
      navigate(link.page);
    }
  };

  const Component = link.page ? 'button' : 'a';
  const props = link.page
    ? { onClick: handleClick }
    : { href: link.href ?? '#', target: '_blank', rel: 'noopener noreferrer' };

  return (
    <Component
      {...props}
      className="block w-full text-left text-sm text-gray-300 transition-colors duration-200 hover:text-white hover:translate-x-1 transform"
    >
      {language === 'bn' ? link.labelBn : link.label}
    </Component>
  );
}

// ---- Footer Column ----
function FooterColumn({
  title,
  titleBn,
  links,
  language,
}: {
  title: string;
  titleBn: string;
  links: FooterLink[];
  language: 'en' | 'bn';
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold uppercase tracking-wider text-white">
        {language === 'bn' ? titleBn : title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLinkItem link={link} language={language} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---- Main Footer Component ----
export default function Footer() {
  const { language } = useLanguageStore();

  return (
    <>
      <footer className="bg-[#2D4168] text-white">
        {/* ---- Top Section: Brand ---- */}
        <div className="border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <motion.button
                onClick={() => useNavigationStore.getState().navigate('home')}
                className="inline-flex items-center gap-2 text-2xl font-bold text-white transition-opacity hover:opacity-80"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                  <span className="text-lg font-bold text-white">M</span>
                </div>
                Mou &amp; Dream
              </motion.button>
              <p className="mt-4 text-sm leading-relaxed text-gray-300">
                আমরা বিক্রেতা নই, আমরা কিউরেটর। হাজারো পণ্যের ভিড় থেকে আপনার জন্য সেরাটাই
                আমাদের পছন্দ।
              </p>
            </div>
          </div>
        </div>

        {/* ---- Middle Section: 4 Columns ---- */}
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Quick Links */}
            <FooterColumn
              title="Quick Links"
              titleBn="দ্রুত লিংক"
              links={quickLinks}
              language={language}
            />

            {/* Customer Service */}
            <FooterColumn
              title="Customer Service"
              titleBn="গ্রাহক সেবা"
              links={serviceLinks}
              language={language}
            />

            {/* Categories */}
            <FooterColumn
              title="Categories"
              titleBn="ক্যাটাগরি"
              links={categoryLinks}
              language={language}
            />

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {language === 'bn' ? 'যোগাযোগ' : 'Contact Info'}
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:hello@moudndream.com"
                    className="flex items-start gap-2.5 text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>hello@moudndream.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+8801700000000"
                    className="flex items-start gap-2.5 text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>+880 1700-000000</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-2.5 text-sm text-gray-300">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      House 42, Road 11, Banani<br />
                      Dhaka 1213, Bangladesh
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---- Bottom Section: Copyright + Social ---- */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-xs text-gray-400 sm:text-sm">
              © 2026 Mou &amp; Dream. All rights reserved. Made with{' '}
              <Heart className="inline h-3 w-3 text-red-400" /> in Bangladesh
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-300 transition-colors hover:bg-white/20 hover:text-white"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ---- WhatsApp Floating Button ---- */}
      <motion.a
        href="https://wa.me/8801700000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-shadow hover:shadow-xl hover:shadow-[#25D366]/40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.8 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Phone className="h-6 w-6" />
      </motion.a>
    </>
  );
}
