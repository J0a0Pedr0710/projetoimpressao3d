import { renderHook } from '@testing-library/react';
import { useNavigate, useParams } from 'react-router-dom';

import { useBillingAddress } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';

import { useBillingAddressEditForm } from '.';

vi.mock('@/contexts');
vi.mock('react-router-dom');
MockImport([useBillingAddress]);

describe('useBillingAddressEditForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useNavigate, vi.fn());
    MockValue(useParams, { billingAddressId: 'address-1' });
    MockValue(useBillingAddress, {
      billingAddresses: [],
      updateBillingAddress: vi.fn().mockResolvedValue(true),
    });
  });

  it('should expose billing address edit controls', () => {
    const { result } = renderHook(() => useBillingAddressEditForm());

    expect(result.current.control).toBeDefined();
    expect(result.current.onSubmit).toBeTypeOf('function');
  });
});
