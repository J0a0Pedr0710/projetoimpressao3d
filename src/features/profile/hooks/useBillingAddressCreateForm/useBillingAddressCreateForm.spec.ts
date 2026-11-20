import { renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';

import { useBillingAddress } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';

import { useBillingAddressCreateForm } from '.';

vi.mock('@/contexts');
vi.mock('react-router-dom');
MockImport([useBillingAddress]);

describe('useBillingAddressCreateForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useNavigate, vi.fn());
    MockValue(useBillingAddress, { addBillingAddress: vi.fn().mockResolvedValue(true) });
  });

  it('should expose billing address form controls', () => {
    const { result } = renderHook(() => useBillingAddressCreateForm());

    expect(result.current.control).toBeDefined();
    expect(result.current.onSubmit).toBeTypeOf('function');
  });
});
