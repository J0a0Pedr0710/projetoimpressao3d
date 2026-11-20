import { act, renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';

import { useApp, useAuth, useBillingAddress, useProfile } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext, mockAuthContext } from '@/test/mocks/contexts';

import { useBuyProduct } from '.';

vi.mock('@/contexts');
vi.mock('react-router-dom');
MockImport([useApp, useAuth, useBillingAddress, useProfile]);

describe('useBuyProduct', () => {
  const navigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useNavigate, navigate);
    MockValue(useApp, mockAppContext);
    MockValue(useAuth, { ...mockAuthContext, token: undefined });
    MockValue(useProfile, { profile: {}, addAddress: vi.fn() });
    MockValue(useBillingAddress, { billingAddresses: [], addBillingAddress: vi.fn() });
  });

  it('should redirect unauthenticated users to sign-in', () => {
    const { result } = renderHook(() => useBuyProduct('product-1'));

    act(() => result.current.addToCart());

    expect(navigate).toHaveBeenCalledWith('/sign-in');
  });
});
