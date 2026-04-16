import { create } from 'zustand';
import type { User, Language } from '@/lib/types';
import { translations } from '@/lib/data';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, _password: string) => Promise<boolean>;
  register: (name: string, email: string, _password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email: string) => {
    if (email === 'admin@moudndream.com') {
      set({
        user: {
          id: 'admin-1', name: 'Admin User', email: 'admin@moudndream.com',
          role: 'admin', createdAt: '2025-12-01T00:00:00',
        },
        isAuthenticated: true,
      });
      return true;
    }
    set({
      user: {
        id: 'user-1', name: email.split('@')[0], email,
        phone: '+8801712345678',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        role: 'customer',
        address: { fullName: email.split('@')[0], phone: '+8801712345678', street: 'Dhaka', city: 'Dhaka', district: 'Dhaka', isDefault: true },
        createdAt: new Date().toISOString(),
      },
      isAuthenticated: true,
    });
    return true;
  },
  register: async (name: string, email: string) => {
    set({
      user: { id: 'user-new', name, email, role: 'customer', createdAt: new Date().toISOString() },
      isAuthenticated: true,
    });
    return true;
  },
  logout: () => set({ user: null, isAuthenticated: false }),
  updateProfile: (data) => set((state) => ({ user: state.user ? { ...state.user, ...data } : null })),
}));

interface LanguageStore {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const useLanguageStore = create<LanguageStore>((set, get) => ({
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),
  t: (key: string) => {
    const { language } = get();
    return translations[language]?.[key] ?? translations['en']?.[key] ?? key;
  },
}));
