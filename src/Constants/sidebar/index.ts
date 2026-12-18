import { messages } from '@/assets/messages';
import type { ISideBarOptions } from '@/types/props';

const { myOrders, catalogAdmin, logIn, favorites } = messages.texts;

export const defaultSidebarOptions: ISideBarOptions[] = [
  {
    icon: 'orders',
    activeIcon: 'ordersActive',
    name: myOrders,
    to: '/profile/my-orders',
    enableTypes: ['USER'],
    showOnPath: '/profile',
  },

  {
    icon: 'catalog',
    activeIcon: 'catalogActive',
    name: catalogAdmin,
    to: '/profile/products',
    enableTypes: ['ADMIN'],
    showOnPath: '/profile',
  },

  {
    icon: 'favorite',
    activeIcon: 'favoriteActive',
    name: favorites,
    to: '/profile/favorites',
    enableTypes: ['USER', 'ADMIN'],
  },

  {
    icon: 'login',
    name: logIn,
    to: '/sign-in',
    enableTypes: ['GUEST'],
  },
];
