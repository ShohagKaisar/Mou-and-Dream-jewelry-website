'use client';

import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useNavigationStore } from '@/store/useNavigationStore';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useLanguageStore } from '@/store/useAuthStore';
import type { PageRoute } from '@/lib/types';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Menu,
  Search,
  ShoppingCart,
  User,
  Sun,
  Moon,
  Globe,
  LogOut,
  Package,
  LayoutDashboard,
  X,
  ChevronRight,
} from 'lucide-react';

// ---- Nav link data ----
interface NavLink {
  label: string;
  labelBn: string;
  page: PageRoute;
}

const navLinks: NavLink[] = [
  { label: 'Home', labelBn: 'হোম', page: 'home' },
  { label: 'All Products', labelBn: 'সকল পণ্য', page: 'products' },
  { label: 'Flash Sale', labelBn: 'ফ্ল্যাশ সেল', page: 'products' },
  { label: 'Categories', labelBn: 'ক্যাটাগরি', page: 'products' },
  { label: 'Contact', labelBn: 'যোগাযোগ', page: 'home' },
];

// ---- Hover underline animation component ----
function NavLinkItem({
  link,
  isActive,
  onClick,
  language,
}: {
  link: NavLink;
  isActive: boolean;
  onClick: () => void;
  language: 'en' | 'bn';
}) {
  return (
    <button
      onClick={onClick}
      className="relative px-1 py-2 text-sm font-medium transition-colors hover:text-[#2D5A7B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A7B]/40 rounded"
    >
      <span className={cn(isActive ? 'text-[#2D5A7B]' : 'text-gray-700 dark:text-gray-300')}>
        {language === 'bn' ? link.labelBn : link.label}
      </span>
      {isActive && (
        <motion.div
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#2D5A7B]"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
      <motion.span
        className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#2D5A7B] rounded-full"
        whileHover={{ width: '100%' }}
        transition={{ duration: 0.2 }}
      />
    </button>
  );
}

// ---- Mobile nav item ----
function MobileNavItem({
  link,
  isActive,
  onClick,
  language,
}: {
  link: NavLink;
  isActive: boolean;
  onClick: () => void;
  language: 'en' | 'bn';
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
        isActive
          ? 'bg-[#2D5A7B]/10 text-[#2D5A7B] dark:bg-[#2D5A7B]/20'
          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
      )}
    >
      <span>{language === 'bn' ? link.labelBn : link.label}</span>
      <ChevronRight className="h-4 w-4 opacity-40" />
    </button>
  );
}

// ---- Main Header Component ----
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { theme, setTheme } = useTheme();
  const navigate = useNavigationStore((s) => s.navigate);
  const currentPage = useNavigationStore((s) => s.currentPage);
  const totalItems = useCartStore((s) => s.totalItems);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const { user, isAuthenticated, logout } = useAuthStore();
  const { language, setLanguage } = useLanguageStore();
  // Scroll listener for shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback(
    (page: PageRoute) => {
      navigate(page);
      setMobileOpen(false);
    },
    [navigate]
  );

  const handleCartClick = useCallback(() => {
    toggleCart();
  }, [toggleCart]);

  const handleLogout = useCallback(() => {
    logout();
    navigate('home');
  }, [logout, navigate]);

  const itemCount = totalItems();

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-white transition-shadow duration-300 dark:bg-gray-950',
        scrolled
          ? 'shadow-md border-gray-200 dark:border-gray-800'
          : 'border-gray-100 dark:border-gray-900'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* ---- Left: Mobile hamburger ---- */}
        <div className="flex items-center lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-700 hover:text-[#2D5A7B] dark:text-gray-300 dark:hover:text-[#2D5A7B]"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex h-full flex-col">
                {/* Mobile header */}
                <div className="flex items-center justify-between border-b px-4 py-4">
                  <button
                    onClick={() => handleNavClick('home')}
                    className="text-lg font-bold text-[#2D5A7B]"
                  >
                    Mou &amp; Dream
                  </button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMobileOpen(false)}
                    className="h-8 w-8"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Mobile nav links */}
                <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                  {navLinks.map((link) => (
                    <MobileNavItem
                      key={link.label}
                      link={link}
                      isActive={currentPage === link.page}
                      onClick={() => handleNavClick(link.page)}
                      language={language}
                    />
                  ))}

                  {/* Mobile-only additional links */}
                  <div className="my-3 border-t" />
                  {isAuthenticated ? (
                    <>
                      <button
                        onClick={() => handleNavClick('profile')}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                      >
                        <span>{language === 'bn' ? 'প্রোফাইল' : 'Profile'}</span>
                        <ChevronRight className="h-4 w-4 opacity-40" />
                      </button>
                      <button
                        onClick={() => handleNavClick('orders')}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                      >
                        <span>{language === 'bn' ? 'অর্ডার সমূহ' : 'My Orders'}</span>
                        <ChevronRight className="h-4 w-4 opacity-40" />
                      </button>
                      {user?.role === 'admin' && (
                        <button
                          onClick={() => handleNavClick('admin')}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                        >
                          <span>{language === 'bn' ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}</span>
                          <ChevronRight className="h-4 w-4 opacity-40" />
                        </button>
                      )}
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                      >
                        <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>
                        <LogOut className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleNavClick('auth')}
                      className="flex w-full items-center justify-between rounded-lg bg-[#2D5A7B] px-3 py-2.5 text-sm font-medium text-white hover:bg-[#2D5A7B]/90"
                    >
                      <span>{language === 'bn' ? 'লগইন / রেজিস্টার' : 'Login / Register'}</span>
                      <User className="h-4 w-4" />
                    </button>
                  )}
                </nav>

                {/* Mobile footer */}
                <div className="border-t px-4 py-3 text-xs text-gray-500">
                  © 2026 Mou &amp; Dream
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* ---- Center-Left: Brand Logo ---- */}
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2D5A7B]">
            <span className="text-sm font-bold text-white">M</span>
          </div>
          <span className="text-xl font-bold text-[#2D5A7B] dark:text-[#3A7199]">
            Mou &amp; Dream
          </span>
        </button>

        {/* ---- Center: Desktop Navigation ---- */}
        <nav className="hidden lg:flex lg:items-center lg:gap-6">
          {navLinks.map((link) => (
            <NavLinkItem
              key={link.label}
              link={link}
              isActive={currentPage === link.page}
              onClick={() => handleNavClick(link.page)}
              language={language}
            />
          ))}
        </nav>

        {/* ---- Right: Actions ---- */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Search */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-gray-700 hover:text-[#2D5A7B] dark:text-gray-300 dark:hover:text-[#2D5A7B]"
            aria-label="Search"
            onClick={() => navigate('products')}
          >
            <Search className="h-[18px] w-[18px]" />
          </Button>

          {/* Theme toggle */}
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-gray-700 hover:text-[#2D5A7B] dark:text-gray-300 dark:hover:text-[#2D5A7B]"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </Button>
          )}

          {/* Language toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="hidden h-9 gap-1 px-2 text-xs font-semibold text-gray-700 hover:text-[#2D5A7B] dark:text-gray-300 dark:hover:text-[#2D5A7B] sm:flex"
            aria-label="Toggle language"
            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
          >
            <Globe className="h-4 w-4" />
            <span>{language === 'en' ? 'BN' : 'EN'}</span>
          </Button>

          {/* Cart */}
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 text-gray-700 hover:text-[#2D5A7B] dark:text-gray-300 dark:hover:text-[#2D5A7B]"
            aria-label="Shopping cart"
            onClick={handleCartClick}
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            {itemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold leading-none text-white"
              >
                {itemCount > 99 ? '99+' : itemCount}
              </motion.span>
            )}
          </Button>

          {/* User Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-gray-700 hover:text-[#2D5A7B] dark:text-gray-300 dark:hover:text-[#2D5A7B]"
                aria-label="User menu"
              >
                <User className="h-[18px] w-[18px]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {isAuthenticated && user ? (
                <>
                  {/* User info */}
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('profile')} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    {language === 'bn' ? 'প্রোফাইল' : 'Profile'}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('orders')} className="cursor-pointer">
                    <Package className="mr-2 h-4 w-4" />
                    {language === 'bn' ? 'আমার অর্ডার' : 'My Orders'}
                  </DropdownMenuItem>
                  {user.role === 'admin' && (
                    <DropdownMenuItem onClick={() => navigate('admin')} className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      {language === 'bn' ? 'অ্যাডমিন' : 'Admin Panel'}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    {language === 'bn' ? 'লগআউট' : 'Logout'}
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem onClick={() => navigate('auth')} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    {language === 'bn' ? 'লগইন / রেজিস্টার' : 'Login / Register'}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
