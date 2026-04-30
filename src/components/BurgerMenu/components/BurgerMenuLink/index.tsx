import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { Divider } from '@mui/material';
import React from 'react';
import {
  StyledBurgerMenuLink,
  StyledBurgerMenuLinkAndIcon,
  StyledBurgerMenuLinkContainer,
} from './styles';

interface Props {
  link: string;
  text: string;
  onClick?: () => void;
}

const BurgerMenuLink: React.FC<Props> = ({ link, text, onClick }) => {
  return (
    <StyledBurgerMenuLinkContainer>
      <StyledBurgerMenuLinkAndIcon>
        <StyledBurgerMenuLink onClick={onClick} href={link} passHref>
          {text}
          <ArrowRightAltIcon />
        </StyledBurgerMenuLink>
      </StyledBurgerMenuLinkAndIcon>
      <Divider orientation="horizontal" />
    </StyledBurgerMenuLinkContainer>
  );
};

export default BurgerMenuLink;
