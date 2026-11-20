import { messages } from '@/assets/messages';
import type { IMainTemplateRouteHandle } from '@/types/props';

const {
  home,
  paymentCart,
  personalData,
  profile,
  registeredAddresses,
  billingAddresses,
  myOrders,
  catalog,
  product,
  favorites,
  catalogAdmin,
  addProduct,
  editProduct,
  addAddress,
  addBillingAddress,
  editDeliveryAddress,
  editBillingAddress,
} = messages.titles;

export const homePage = { name: home, to: '/' };
const profilePage = { name: profile, to: '/profile' };
const catalogPage = { name: catalog, to: '/catalog' };
const catalogAdminPage = { name: catalogAdmin, to: '/profile/products' };
const registeredAddressesPage = { name: registeredAddresses, to: '/profile/addresses' };
const billingAddressesPage = { name: billingAddresses, to: '/profile/billing-addresses' };

export const cartRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage],
  actualPage: paymentCart,
  mobileUserSectionIsVisible: false,
};

export const profileRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage],
  actualPage: profile,
};

export const profilePersonalDataRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage],
  actualPage: personalData,
};

export const profileAddresses: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage],
  actualPage: registeredAddresses,
};

export const addProfileAddressRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage, registeredAddressesPage],
  actualPage: addAddress,
};

export const editProfileAddressRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage, registeredAddressesPage],
  actualPage: editDeliveryAddress,
};

export const billingAddressesRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage],
  actualPage: billingAddresses,
};

export const addBillingAddressRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage, billingAddressesPage],
  actualPage: addBillingAddress,
};

export const editBillingAddressRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage, billingAddressesPage],
  actualPage: editBillingAddress,
};

export const myOrdersRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage],
  actualPage: myOrders,
  allowContextLoading: false,
};

export const favoritesRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage],
  actualPage: favorites,
};

export const catalogRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage],
  actualPage: catalog,
};

export const productRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, catalogPage],
  actualPage: product,
};

export const catalogAdminRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage],
  actualPage: catalogAdmin,
};

export const addProductRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage, catalogAdminPage],
  actualPage: addProduct,
};

export const editProductRouteHandle: IMainTemplateRouteHandle = {
  pages: [homePage, profilePage, catalogAdminPage],
  actualPage: editProduct,
};
