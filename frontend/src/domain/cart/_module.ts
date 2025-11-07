/**
 * @module cart
 * @summary Shopping cart domain module
 * @description Manages shopping cart state and operations
 * @domain functional
 * @version 1.0.0
 */

export * from './stores/cartStore';
export * from './types';

export const moduleMetadata = {
  name: 'cart',
  domain: 'functional',
  version: '1.0.0',
  publicStores: ['cartStore'],
  dependencies: {
    internal: ['@/core/lib/utils'],
    external: ['zustand'],
    domains: [],
  },
  exports: {
    stores: ['useCartStore'],
    types: ['CartItem', 'CartStore'],
  },
} as const;
