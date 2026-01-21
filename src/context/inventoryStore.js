import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { enrichProduct } from '@/lib/productHelpers';

export const useInventoryStore = create(
  persist(
    (set, get) => ({
      products: [],
      isLoading: false,
      error: null,

      setProducts: (products) => set({ products, error: null }),

      addProduct: (product) =>
        set((state) => ({
          products: [...state.products, product],
        })),

      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates, updated_at: new Date().toISOString() } : p
          ),
        })),

      changeProductStatus: (id, status) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id
              ? { ...p, status, updated_at: new Date().toISOString() }
              : p
          ),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      // Selectores
      getActiveProducts: () => {
        const products = get().products.filter((p) => p.status === 'ACTIVE');
        return products
          .map(enrichProduct)
          .sort((a, b) => a.days_left - b.days_left); // Los que vencen primero arriba
      },

      getProductById: (id) => {
        return get().products.find((p) => p.id === id);
      },

      getCriticalProducts: () => {
        const active = get().getActiveProducts();
        return active.filter((p) => p.alert_level === 'critical' || p.alert_level === 'warning');
      },
    }),
    {
      name: 'snackstock-inventory', // Nombre en localStorage
      partialize: (state) => ({ products: state.products }), // Solo persiste products
    }
  )
);
