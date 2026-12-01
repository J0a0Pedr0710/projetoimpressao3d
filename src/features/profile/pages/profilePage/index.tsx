import { messages } from '@/assets/messages';
import { useAuth, useProfile } from '@/contexts';
import { FileInput } from '@/features/profile/atoms/fileInput';
import { useUpdateProfileImage } from '@/features/profile/hooks/useUpdateProfileImage';
import { OptionsCard } from '@/features/profile/molecules/optionsCard';
import { AddressSummary } from '@/features/profile/organisms/addressSummary';
import { MyData } from '@/features/profile/organisms/myData';
import {
  ProfileContainer,
  ProfileHeader,
  ProfileOptions,
  ProfileOverview,
} from '@/features/profile/pages/profilePage/style';
import { Avatar } from '@/features/shared/atoms/avatar';
import { NameAbbreviation } from '@/features/shared/atoms/nameAbbreviation';
import { Title } from '@/features/shared/atoms/title';
import { useNavigations } from '@/utils/services/getNavigation';

export const ProfilePage = () => {
  const { user } = useAuth();
  const { imgProfile, profile } = useProfile();
  const { updateProfileImage } = useUpdateProfileImage();

  const {
    handleEditProfileDataNavigation,
    handleAddressesNavigation,
    handleOrdersNavigation,
    handleFavoritesNavigation,
  } = useNavigations();

  const { myData, myOrders, addressess, favorites } = messages.texts;

  const fullname = user ? `${profile.firstName} ${profile.lastName}`.trim() : '';

  return (
    <>
      <ProfileContainer>
        <ProfileHeader>
          {imgProfile ? <Avatar src={imgProfile} /> : <NameAbbreviation name={fullname} />}

          <FileInput
            type="file"
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            onChange={updateProfileImage}
          />

          <Title isBold size="xl" className="profile-name">
            {fullname}
          </Title>
        </ProfileHeader>

        <ProfileOptions>
          <OptionsCard
            icon="user"
            title={myData}
            color="primary600"
            onClick={handleEditProfileDataNavigation}
          />
          <OptionsCard
            icon="orders"
            title={myOrders}
            color="primary600"
            onClick={handleOrdersNavigation}
          />
          <OptionsCard
            icon="location"
            title={addressess}
            color="primary600"
            onClick={handleAddressesNavigation}
          />
          <OptionsCard
            icon="favorite"
            title={favorites}
            color="primary600"
            onClick={handleFavoritesNavigation}
          />
        </ProfileOptions>

        <ProfileOverview>
          <AddressSummary />
          <MyData />
        </ProfileOverview>
      </ProfileContainer>
    </>
  );
};
