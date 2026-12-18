import { type RouteObject } from 'react-router-dom';

import {
  addBillingAddressRouteHandle,
  addProductRouteHandle,
  addProfileAddressRouteHandle,
  billingAddressesRouteHandle,
  cartRouteHandle,
  catalogAdminRouteHandle,
  catalogRouteHandle,
  editBillingAddressRouteHandle,
  editProductRouteHandle,
  editProfileAddressRouteHandle,
  favoritesRouteHandle,
  myOrdersRouteHandle,
  productRouteHandle,
  profileAddresses,
  profilePersonalDataRouteHandle,
  profileRouteHandle,
} from '@/constants/mainTemplateRouteHandles';
import { About } from '@/features/about';
import { CartPage } from '@/features/cart/pages/cartPage';
import { AdminProductFormPage } from '@/features/catalog/pages/adminProductFormPage';
import { AdminProductsPage } from '@/features/catalog/pages/adminProductsPage';
import { CatalogPage } from '@/features/catalog/pages/catalogPage';
import { FavoritesPage } from '@/features/catalog/pages/favoritesPage';
import { ProductPage } from '@/features/catalog/pages/productPage';
import { AddBillingAddressPage } from '@/features/profile/pages/addBillingAddressPage';
import { AddProfilePage } from '@/features/profile/pages/addProfilePage';
import { BillingAddressPage } from '@/features/profile/pages/billingAddressPage';
import { BillingAddressPageEdit } from '@/features/profile/pages/billingAddressPageEdit';
import { MyOrders } from '@/features/profile/pages/myOrders';
import { ProfileAddressPageEdit } from '@/features/profile/pages/profileAddressPageEdit';
import { ProfilePage } from '@/features/profile/pages/profilePage';
import { ProfilePersonalDataPage } from '@/features/profile/pages/profilePersonalDataPage';
import { RegisterAddresses } from '@/features/profile/pages/registeredAddresses';
import { EmailConfirmPage } from '@/features/register/pages/emailConfirmPage';
import { ForgotPasswordPage } from '@/features/register/pages/forgotPasswordPage';
import { RecoverPasswordPage } from '@/features/register/pages/recoverPasswordPage';
import { SignInPage } from '@/features/signIn/pages/signInPage';
import { ConfirmRegistrationPage } from '@/features/signUp/pages/confirmRegistrationPage';
import { EmailVerifiedPage } from '@/features/signUp/pages/emailVerifiedPage';
import { SignUpPage } from '@/features/signUp/pages/signUpPage';
import { AuthenticatedLayout } from '@/routes/layouts/authenticatedLayout';
import { PublicLayout } from '@/routes/layouts/publicLayout';

export const routeConfig: RouteObject[] = [
  { path: '/sobre', element: <About /> },

  {
    path: '/profile',
    element: <AuthenticatedLayout />,
    handle: profileRouteHandle,
    children: [
      { index: true, element: <ProfilePage /> },
      {
        path: 'addAddress',
        element: <AddProfilePage />,
        handle: addProfileAddressRouteHandle,
      },
      {
        path: 'address/:addressId',
        element: <ProfileAddressPageEdit />,
        handle: editProfileAddressRouteHandle,
      },
      {
        path: 'edit',
        element: <ProfilePersonalDataPage />,
        handle: profilePersonalDataRouteHandle,
      },
      {
        path: 'addresses',
        element: <RegisterAddresses />,
        handle: profileAddresses,
      },
      {
        path: 'billing-addresses',
        element: <BillingAddressPage />,
        handle: billingAddressesRouteHandle,
      },
      {
        path: 'addBillingAddress',
        element: <AddBillingAddressPage />,
        handle: addBillingAddressRouteHandle,
      },
      {
        path: 'billing-address/:billingAddressId',
        element: <BillingAddressPageEdit />,
        handle: editBillingAddressRouteHandle,
      },
      { path: 'my-orders', element: <MyOrders />, handle: myOrdersRouteHandle },
      { path: 'favorites', element: <FavoritesPage />, handle: favoritesRouteHandle },
      { path: 'products', element: <AdminProductsPage />, handle: catalogAdminRouteHandle },
      { path: 'products/new', element: <AdminProductFormPage />, handle: addProductRouteHandle },
      {
        path: 'products/:productId',
        element: <AdminProductFormPage />,
        handle: editProductRouteHandle,
      },
    ],
  },

  {
    path: '/cart',
    element: <AuthenticatedLayout />,
    handle: cartRouteHandle,
    children: [{ index: true, element: <CartPage /> }],
  },

  {
    path: '/forgot-password',
    children: [
      { index: true, element: <ForgotPasswordPage /> },
      { path: 'email-confirm', element: <EmailConfirmPage /> },
    ],
  },

  {
    path: '/sign-up',
    children: [
      { index: true, element: <SignUpPage /> },
      { path: 'confirm', element: <ConfirmRegistrationPage /> },
      { path: 'email-verified', element: <EmailVerifiedPage /> },
    ],
  },

  { path: '/sign-in', element: <SignInPage /> },

  { path: '/forgotPassword', element: <RecoverPasswordPage /> },

  {
    element: <PublicLayout />,
    children: [
      { index: true, element: <CatalogPage />, handle: catalogRouteHandle },
      { path: '/products/:productId', element: <ProductPage />, handle: productRouteHandle },
    ],
  },
];
