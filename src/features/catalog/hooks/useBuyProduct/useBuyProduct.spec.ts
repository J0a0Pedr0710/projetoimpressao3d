import { act, renderHook, waitFor } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';

import { useApp, useAuth, useCart } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext, mockAuthContext, mockCartContext } from '@/test/mocks/contexts';

import { useBuyProduct } from '.';

vi.mock('@/contexts');
vi.mock('react-router-dom');
MockImport([useApp, useAuth, useCart]);

describe('useBuyProduct', () => {
  const navigate = vi.fn();
  const addItem = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useNavigate, navigate);
    MockValue(useApp, mockAppContext);
    MockValue(useAuth, { ...mockAuthContext, token: undefined });
    MockValue(useCart, { ...mockCartContext, addItem });
  });

  it('should redirect unauthenticated users to sign-in', () => {
    const { result } = renderHook(() => useBuyProduct('product-1'));

    act(() => result.current.addToCart());

    expect(navigate).toHaveBeenCalledWith('/sign-in');
    expect(addItem).not.toHaveBeenCalled();
  });

  it('adds the chosen quantity to the cart and goes to the cart on "buy now"', async () => {
    MockValue(useAuth, mockAuthContext);
    addItem.mockResolvedValue(true);
    const { result } = renderHook(() => useBuyProduct('product-1'));

    await act(async () => {
      await result.current.onBuy();
    });

    await waitFor(() => expect(navigate).toHaveBeenCalledWith('/cart'));
    expect(addItem).toHaveBeenCalledWith('product-1', 1);
  });

  it('accepts quantities greater than 99', async () => {
    MockValue(useAuth, mockAuthContext);
    addItem.mockResolvedValue(true);
    const { result } = renderHook(() => useBuyProduct('product-1'));

    act(() => result.current.setValue('quantity', '100'));
    await act(async () => {
      await result.current.onBuy();
    });

    await waitFor(() => expect(navigate).toHaveBeenCalledWith('/cart'));
    expect(addItem).toHaveBeenCalledWith('product-1', 100);
  });

  it('uses the chosen quantity when adding from the product page', async () => {
    MockValue(useAuth, mockAuthContext);
    addItem.mockResolvedValue(true);
    const { result } = renderHook(() => useBuyProduct('product-1'));

    act(() => result.current.setValue('quantity', '125'));
    act(() => result.current.addToCart());

    await waitFor(() => expect(addItem).toHaveBeenCalledWith('product-1', 125));
  });

  it('stays on the page when the cart update fails', async () => {
    MockValue(useAuth, mockAuthContext);
    addItem.mockResolvedValue(false);
    const { result } = renderHook(() => useBuyProduct('product-1'));

    await act(async () => {
      result.current.addToCart();
    });

    await waitFor(() => expect(addItem).toHaveBeenCalledWith('product-1', 1));
    expect(navigate).not.toHaveBeenCalledWith('/cart');
  });
});
