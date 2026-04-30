'use client';
import React from 'react';
import { StyledContentContainer } from '~/components/ContentHome/styles';
import InfoRowSection from '~/components/InfoRowSection';
import { Box } from '~/components/mui';
import PopularDestinations from '~/components/PopularDestinations';
import SearchBundlesInput from '~/components/SearchBundlesInput';
import WhatsAppButton from '~/components/WhatsAppButton';
import useResellerStore from '~/stores/resellerStore';
import { ResellerLayout } from '..';
import {
  StyledResellerHomeContainer,
  StyledResellerHomeMainContent,
  StyledResellerHomeMainContentContainer,
  StyledResellerText,
} from './styles';

const Home: React.FC = () => {
  const { resellerInfo } = useResellerStore();
  return (
    <ResellerLayout>
      <StyledResellerHomeContainer>
        <Box
          sx={{
            backgroundImage: `url(${resellerInfo.home?.backgroundImage}) `,
            width: '100%',
            height: '100%',
            paddingTop: { xs: '0px', md: '60px' },
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        >
          <StyledResellerHomeMainContentContainer>
            <StyledResellerHomeMainContent>
              <StyledResellerText
                fontWeight="bold"
                fontSize="2rem"
                color={resellerInfo.palette.primary}
              >
                {resellerInfo.home?.main_heading}
              </StyledResellerText>

              <StyledResellerText fontWeight="500" fontSize="1rem" color={'#000'}>
                {resellerInfo.home?.main_description}
              </StyledResellerText>

              <StyledResellerText
                component="a"
                href="/reseller/esim"
                fontWeight="bold"
                fontSize="1.25rem"
                color={resellerInfo.palette.secondary}
                underline={true}
              >
                {resellerInfo.home?.main_get_esim}
              </StyledResellerText>
              <SearchBundlesInput lang="es" />
            </StyledResellerHomeMainContent>
          </StyledResellerHomeMainContentContainer>
        </Box>
      </StyledResellerHomeContainer>
      <StyledContentContainer>
        <PopularDestinations />
      </StyledContentContainer>

      <Box sx={{ alignItems: 'center' }}>
        {resellerInfo.home?.sections?.map((section: any, index) => (
          <InfoRowSection
            title={section.heading}
            description={section.description}
            imageSrc={section.image_url}
            imageAlt={section.heading}
            reverse={index % 2 === 0 ? false : true}
            key={index}
          />
        ))}
      </Box>

      <WhatsAppButton />
    </ResellerLayout>
  );
};

export default Home;
