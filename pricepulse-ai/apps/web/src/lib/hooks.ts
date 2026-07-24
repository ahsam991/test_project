'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi, watchlistApi, dealsApi, couponsApi, storesApi, categoriesApi, notificationsApi, userApi, analyticsApi } from '@/lib/api';

// Products
export function useProducts(filters?: any) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => productsApi.search(filters),
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(id),
    enabled: !!id,
  });
}

export function usePriceHistory(id: string) {
  return useQuery({
    queryKey: ['price-history', id],
    queryFn: () => productsApi.getPriceHistory(id),
    enabled: !!id,
  });
}

export function useSimilarProducts(id: string) {
  return useQuery({
    queryKey: ['similar-products', id],
    queryFn: () => productsApi.getSimilar(id),
    enabled: !!id,
  });
}

// Watchlist
export function useWatchlist() {
  return useQuery({
    queryKey: ['watchlist'],
    queryFn: () => watchlistApi.getAll(),
  });
}

export function useCreateWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { name?: string; isPublic?: boolean }) =>
      watchlistApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
    },
  });
}

export function useAddToWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ watchlistId, productId, targetPrice }: { watchlistId: string; productId: string; targetPrice?: number }) =>
      watchlistApi.addItem(watchlistId, productId, targetPrice),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
    },
  });
}

// Deals
export function useDeals(params?: any) {
  return useQuery({
    queryKey: ['deals', params],
    queryFn: () => dealsApi.getAll(params),
  });
}

export function useFlashSales() {
  return useQuery({
    queryKey: ['flash-sales'],
    queryFn: () => dealsApi.getFlashSales(),
  });
}

// Coupons
export function useCoupons(params?: any) {
  return useQuery({
    queryKey: ['coupons', params],
    queryFn: () => couponsApi.getAll(params),
  });
}

// Stores
export function useStores() {
  return useQuery({
    queryKey: ['stores'],
    queryFn: () => storesApi.getAll(),
  });
}

export function useStore(id: string) {
  return useQuery({
    queryKey: ['store', id],
    queryFn: () => storesApi.getById(id),
    enabled: !!id,
  });
}

// Categories
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.getAll(),
  });
}

// Notifications
export function useNotifications(params?: any) {
  return useQuery({
    queryKey: ['notifications', params],
    queryFn: () => notificationsApi.getAll(params),
  });
}

export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

// User
export function useUserProfile() {
  return useQuery({
    queryKey: ['user-profile'],
    queryFn: () => userApi.getProfile(),
  });
}

export function useUserSubscription() {
  return useQuery({
    queryKey: ['user-subscription'],
    queryFn: () => userApi.getSubscription(),
  });
}

// Analytics
export function useDashboardAnalytics() {
  return useQuery({
    queryKey: ['analytics-dashboard'],
    queryFn: () => analyticsApi.getDashboard(),
  });
}

export function useTrendingProducts() {
  return useQuery({
    queryKey: ['trending-products'],
    queryFn: () => analyticsApi.getTrending(),
  });
}
