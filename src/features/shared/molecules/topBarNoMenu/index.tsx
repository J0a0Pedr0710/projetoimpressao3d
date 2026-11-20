import { Link } from 'react-router-dom';

import { NoMenuWrapper } from './style';

export const TopBarNoMenu = () => {
  return (
    <NoMenuWrapper>
      <Link to="/">
        <img
          src="https://3d-project-image.s3.us-east-1.amazonaws.com/Project-3D-Images/logo-couple-3D_539x214.webp"
          alt="Logo Project"
        />
      </Link>
    </NoMenuWrapper>
  );
};
