import { AppProvider } from '@/contexts/app';
import { AuthProvider } from '@/contexts/auth';
import { BillingAddressProvider } from '@/contexts/billingAddress';
import { CartProvider } from '@/contexts/cart';
import { ProfileProvider } from '@/contexts/profile';
import { SignUpProvider } from '@/contexts/signUp';
import type { IProvider } from '@/types/contexts';

export const Providers = ({ children }: IProvider) => {
  return (
    <AppProvider>
      <AuthProvider>
        <ProfileProvider>
          <BillingAddressProvider>
            <CartProvider>
              <SignUpProvider>{children}</SignUpProvider>
            </CartProvider>
          </BillingAddressProvider>
        </ProfileProvider>
      </AuthProvider>
    </AppProvider>
  );
};
