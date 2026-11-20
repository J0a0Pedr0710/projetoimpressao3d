export type IProfileDataCardProps = {
  profile: {
    firstName: string;
    lastName: string;
    email: string;
  };
  onEdit: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  onExclude?: () => void;
  onChangePassword?: () => void;
};
