import { act, renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';

import { useApp, useAuth, useProfile } from '@/contexts';
import { apiMock } from '@/test/common/apiMock';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext, mockAuthContext } from '@/test/mocks/contexts';

import { useFavoriteProduct } from '.';

vi.mock('@/contexts');
vi.mock('react-router-dom');
MockImport([useApp, useAuth, useProfile]);

describe('useFavoriteProduct', () => {
  const navigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useNavigate, navigate);
    MockValue(useApp, mockAppContext);
    MockValue(useAuth, mockAuthContext);
  });

  it('should redirect to sign-in without authentication', () => {
    MockValue(useAuth, { ...mockAuthContext, token: undefined });
    MockValue(useProfile, { profile: { favorites: [] }, setProfile: vi.fn() });

    const { result } = renderHook(() => useFavoriteProduct());

    act(() => result.current.toggleFavorite('product-1'));

    expect(navigate).toHaveBeenCalledWith('/sign-in');
  });

  it('should add a product to favorites', () => {
    const setProfile = vi.fn();
    MockValue(useProfile, { profile: { favorites: [] }, setProfile });
    apiMock({
      data: { favorites: ['product-1'] },
      method: 'post',
      instance: 'apiProject3DServer',
    });

    const { result } = renderHook(() => useFavoriteProduct());

    act(() => result.current.toggleFavorite('product-1'));

    expect(useApp().setLoading).toHaveBeenCalledWith(true);
  });
});
