import type { IAppContext, IAuthContext, ICartContext } from '@/types/contexts';

import { projectFaker } from '../common/faker';
import { mockUser } from './models';

export const mockAppContext: IAppContext = {
  loading: false,
  setLoading: vi.fn(),
  layoutMenuOpen: null,
  setLayoutMenuOpen: vi.fn(),
  openAlert: vi.fn(),
  isScreenXxs: true,
  isScreenXs: true,
  isScreenSm: true,
  isScreenMd: true,
  isScreenLg: true,
  isScreenXl: true,
  isScreenXl2: true,
  isNotifyDeparture: false,
  setIsNotifyDeparture: vi.fn(),
  openNotifyDepartureModal: vi.fn(),
  pathname: '/',
};

export const mockAuthContext: IAuthContext = {
  isTokenValid: true,
  logout: vi.fn(),
  token: projectFaker.string.uuid(),
  user: mockUser,
  setToken: vi.fn(),
  setUser: vi.fn(),
};

export const mockCartContext: ICartContext = {
  cart: { items: [], subtotal: 0, hasUnavailableItems: false },
  setCart: vi.fn(),
  cartCount: 0,
  isLoadingCart: false,
  refreshCart: vi.fn(),
  addItem: vi.fn(),
  updateItemQuantity: vi.fn(),
  removeItem: vi.fn(),
};
