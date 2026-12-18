import { Outlet } from 'react-router-dom';

import { MainTemplateProvider } from '@/contexts/mainTemplate';
import { MainTemplate } from '@/features/shared/templates/mainTemplate';

export const PublicLayout = () => {
  return (
    <MainTemplateProvider>
      <MainTemplate>
        <Outlet />
      </MainTemplate>
    </MainTemplateProvider>
  );
};
