import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { productsController } from '.';

const mockProduct = { id: 'p-1', name: 'Produto 3D', price: 50, active: true };
const mockProductResponse = { product: mockProduct };
const mockProductsResponse = { products: [mockProduct] };

describe('productsController', () => {
  it('fetches the public products list', async () => {
    apiMock({ method: 'get', data: mockProductsResponse });

    await expect(productsController.getProducts()).resolves.toEqual(mockProductsResponse);
    expect(apiProject3DServer.get).toHaveBeenCalledWith('/products');
  });

  it('fetches the admin products list', async () => {
    apiMock({ method: 'get', data: mockProductsResponse });

    await expect(productsController.getAdminProducts()).resolves.toEqual(mockProductsResponse);
    expect(apiProject3DServer.get).toHaveBeenCalledWith('/products/admin');
  });

  it('fetches a single product by id', async () => {
    apiMock({ method: 'get', data: mockProductResponse });

    await expect(productsController.getProduct('p-1')).resolves.toEqual(mockProductResponse);
    expect(apiProject3DServer.get).toHaveBeenCalledWith('/products/p-1');
  });

  it('creates a new product', async () => {
    const input = { name: 'Produto 3D', description: 'Desc', price: 50, active: true };
    apiMock({ method: 'post', data: mockProductResponse });

    await expect(productsController.createProduct(input)).resolves.toEqual(mockProductResponse);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/products', input);
  });

  it('updates a product by id', async () => {
    const input = { name: 'Produto Atualizado' };
    apiMock({ method: 'patch', data: mockProductResponse });

    await expect(productsController.updateProduct('p-1', input)).resolves.toEqual(mockProductResponse);
    expect(apiProject3DServer.patch).toHaveBeenCalledWith('/products/p-1', input);
  });

  it('deletes a product by id', async () => {
    apiMock({ method: 'delete', data: undefined });

    await expect(productsController.deleteProduct('p-1')).resolves.toBeUndefined();
    expect(apiProject3DServer.delete).toHaveBeenCalledWith('/products/p-1');
  });

  it('favorites a product and returns the updated profile', async () => {
    const response = { favorites: ['p-1'] };
    apiMock({ method: 'post', data: { profile: response } });

    await expect(productsController.favoriteProduct('p-1')).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/products/p-1/favorite');
  });

  it('unfavorites a product and returns the updated profile', async () => {
    const response = { favorites: [] };
    apiMock({ method: 'delete', data: { profile: response } });

    await expect(productsController.unfavoriteProduct('p-1')).resolves.toEqual(response);
    expect(apiProject3DServer.delete).toHaveBeenCalledWith('/products/p-1/favorite');
  });
});
