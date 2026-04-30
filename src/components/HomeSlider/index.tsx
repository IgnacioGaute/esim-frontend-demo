import React from 'react';
import Carousel from 'react-material-ui-carousel';

// import required modules
import { useTranslateSite } from '~/hooks';
import {
  StyledCarouselContainer,
  StyledCarouselImage,
  StyledCarouselMainContainer,
  StyledCarouselNormalContainer,
  StyledCarouselSlide,
  StyledCarouselSlideText,
  StyledCarouselSlideTextContainer,
  StyledCarouselTextDescription,
  StyledCarouselTextTitle,
} from './styles';

interface Props {}

const HomeSlider: React.FC<Props> = () => {
  const { translate } = useTranslateSite('carousel_title');

  const phoneHome = [
    {
      imgUrl:
        'https://airtimeplatform.blob.core.windows.net/airtime/airtimeconnect/slide-1 (1).jpg',
    },
    {
      imgUrl: 'https://airtimeplatform.blob.core.windows.net/airtime/airtimeconnect/slide-2.jpg',
    },
    {
      imgUrl: 'https://airtimeplatform.blob.core.windows.net/airtime/airtimeconnect/slide-3.jpg',
    },
  ];

  return (
    <StyledCarouselMainContainer>
      <StyledCarouselNormalContainer>
        <StyledCarouselContainer>
          <Carousel indicators={false} navButtonsAlwaysInvisible>
            {phoneHome.map((img, index: number) => {
              return (
                <StyledCarouselSlide key={index}>
                  <StyledCarouselSlideText>
                    <StyledCarouselSlideTextContainer>
                      <StyledCarouselTextTitle>
                        {translate('main_title')} <br />
                        {translate('title')}
                      </StyledCarouselTextTitle>
                      <StyledCarouselTextDescription>
                        {translate('description')}
                      </StyledCarouselTextDescription>
                    </StyledCarouselSlideTextContainer>
                  </StyledCarouselSlideText>
                  <StyledCarouselImage src={img.imgUrl} alt="Imagen carussel" />
                </StyledCarouselSlide>
              );
            })}
          </Carousel>
        </StyledCarouselContainer>
      </StyledCarouselNormalContainer>
    </StyledCarouselMainContainer>
  );
};

export default HomeSlider;
