import { create } from 'zustand';
import type { PageRoute } from '@/lib/types';

export const useNavigationStore = create<{
  currentPage: PageRoute;
  productDetailId: string | null;
  orderDetailId: string | null;
  previousPage: PageRoute | null;
  navigate: (page: PageRoute, id?: string) => void;
  goBack: () => void;
}>((set) => ({
  currentPage: 'home',
  productDetailId: null,
  orderDetailId: null,
  previousPage: null,
  navigate: (page, id) =>
    set((state) => ({
      previousPage: state.currentPage,
      currentPage: page,
      productDetailId: page === 'product-detail' ? (id ?? null) : null,
      orderDetailId: page === 'order-detail' ? (id ?? null) : null,
    })),
  goBack: () =>
    set((state) => ({
      currentPage: state.previousPage ?? 'home',
      previousPage: null,
      productDetailId: null,
      orderDetailId: null,
    })),
}));
