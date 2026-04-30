'use client';
import { Stack } from '@mui/material';
import React from 'react';
import { useCompatibilityModal } from '~/hooks';
import { ResellerInfo } from '~/stores/resellerStore';
import { Box, Text } from '../mui';
import {
  StyledFooter,
  StyledFooterHeart,
  StyledFooterInfoContainer,
  StyledFooterInfoContainerBox,
  StyledFooterLi,
  StyledFooterLiA,
  StyledFooterLink,
  StyledFooterLogo,
  StyledFooterLogoAndInfoContainer,
  StyledFooterUl,
} from './styles';

interface FooterHomeProps {
  translate?: any;
  resellerInfo?: ResellerInfo;
}

const FooterHome: React.FC<FooterHomeProps> = ({ translate, resellerInfo }) => {
  const { handleCompatibilityModalOpen } = useCompatibilityModal();

  return (
    <StyledFooter>
      <Box maxWidth="1440px" margin="0 auto" width="100%">
        <StyledFooterLogoAndInfoContainer>
          <a href="/">
            <StyledFooterLogo
              src={
                resellerInfo ? resellerInfo.footer?.logo_url : '/images/airtime-connect-logo.png'
              }
              alt="Logo"
              className="logo"
            />
          </a>

          <Stack className="container1">
            <StyledFooterInfoContainer
              className="navbar"
              direction="row"
              component="nav"
              gap="30px"
              aria-label={translate ? translate('footer.navigation') : 'Footer navigation'}
            >
              <StyledFooterInfoContainerBox>
                <StyledFooterUl className="footer-interest" component="ul">
                  <StyledFooterLi className="footer-help">
                    <StyledFooterLiA href="/help">
                      {translate ? translate('footer.help') : 'Ayuda'}
                    </StyledFooterLiA>
                  </StyledFooterLi>

                  <StyledFooterLi className="footer-help">
                    <Text
                      onClick={handleCompatibilityModalOpen}
                      sx={{
                        color: '#000',
                        fontSize: '0.91rem',
                        fontFamily: 'Montserrat',
                        cursor: 'pointer',
                      }}
                    >
                      {translate ? translate('navbar.compatible') : 'Compatibilidad'}
                    </Text>
                  </StyledFooterLi>
                </StyledFooterUl>
              </StyledFooterInfoContainerBox>

              {/* Columna 2: sin título */}
              <StyledFooterInfoContainerBox>
                <StyledFooterUl className="footer-menu" component="ul">
                  <StyledFooterLi className="footer-terms">
                    <StyledFooterLiA href={translate ? '/terms' : '/reseller/terms'}>
                      {translate ? translate('footer.terms') : 'Términos y condiciones'}
                    </StyledFooterLiA>
                  </StyledFooterLi>
                  <StyledFooterLi className="footer-terms">
                    <StyledFooterLiA href={translate ? '/privacy' : '/reseller/privacy'}>
                      {translate ? translate('footer.privacy') : 'Política de privacidad'}
                    </StyledFooterLiA>
                  </StyledFooterLi>
                </StyledFooterUl>
              </StyledFooterInfoContainerBox>
            </StyledFooterInfoContainer>
          </Stack>
        </StyledFooterLogoAndInfoContainer>

        <Stack className="container-heart" alignSelf="center">
          <StyledFooterHeart className="heart">
            {translate ? translate('footer.made_with_love') : 'Un producto hecho con ❤️ por'}{' '}
            <StyledFooterLink href="https://airtimetech.global/">
              {translate
                ? '  AirTime Tech Global 2024 ®'
                : resellerInfo?.company.name
                ? resellerInfo?.company.name + ' ®'
                : ' AirTime Tech Global 2024 ®'}
            </StyledFooterLink>
          </StyledFooterHeart>
        </Stack>
      </Box>
    </StyledFooter>
  );
};

export default FooterHome;
