import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { billingAddressController } from '.';

const mockAddress = {
  billingAddress: {
    name: 'João Silva',
    telephone: '11999999999',
    cep: '01310100',
    country: 'BR',
    street: 'Avenida Paulista',
    number: '100',
    complement: 'Apto 1',
    neighborhood: 'Bela Vista',
    city: 'São Paulo',
    state: 'São Paulo',
    stateAbbreviation: 'SP',
  },
};

const mockResponse = { billingAddresses: [{ id: 'ba-1', ...mockAddress }] };

describe('billingAddressController', () => {
  it('fetches all billing addresses for the authenticated user', async () => {
    apiMock({ method: 'get', data: mockResponse });

    await expect(billingAddressController.getBillingAddresses()).resolves.toEqual(mockResponse);
    expect(apiProject3DServer.get).toHaveBeenCalledWith('/billing/addresses');
  });

  it('adds a new billing address and returns it', async () => {
    const response = { billingAddress: { id: 'ba-1', ...mockAddress } };
    apiMock({ method: 'post', data: response });

    await expect(billingAddressController.addBillingAddress(mockAddress)).resolves.toEqual(
      response,
    );
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/billing/addAddress', mockAddress);
  });

  it('removes a billing address by id', async () => {
    apiMock({ method: 'delete', data: undefined });

    await expect(billingAddressController.removeBillingAddress('ba-1')).resolves.toBeUndefined();
    expect(apiProject3DServer.delete).toHaveBeenCalledWith('/billing/removeAddress/ba-1');
  });

  it('updates a billing address by id', async () => {
    const response = { billingAddress: { id: 'ba-1', ...mockAddress } };
    apiMock({ method: 'patch', data: response });

    await expect(
      billingAddressController.updateBillingAddress('ba-1', mockAddress),
    ).resolves.toEqual(response);
    expect(apiProject3DServer.patch).toHaveBeenCalledWith(
      '/billing/updateAddress/ba-1',
      mockAddress,
    );
  });

  it('sets a billing address as default', async () => {
    apiMock({ method: 'patch', data: undefined });

    await expect(
      billingAddressController.setDefaultBillingAddress('ba-1'),
    ).resolves.toBeUndefined();
    expect(apiProject3DServer.patch).toHaveBeenCalledWith('/billing/Address/ba-1/default');
  });
});
