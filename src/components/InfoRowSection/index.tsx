'use client';
import styled from '@emotion/styled';
import Image from 'next/image';
import useResellerStore from '~/stores/resellerStore';
interface InfoRowSectionProps {
  title: string;
  description: string;
  buttonText?: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
}

const Section = styled.section<{ reverse: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Montserrat;
  background-color: #ffffff;
  gap: 2rem;
  margin-bottom: 4rem;
  padding: 2rem 1rem;
  width: 80%;

  @media (min-width: 768px) {
    flex-direction: ${props => (props.reverse ? 'row-reverse' : 'row')};
    justify-content: space-between;
    gap: 4rem;
    // padding: 4rem 3rem;
  }

  @media (min-width: 1024px) {
    // padding: 5rem 4rem;
  }
`;

const ContentWrapper = styled.div`
  width: 100%;
  max-width: 600px;

  @media (min-width: 768px) {
    flex: 1;
  }
`;

const Content = styled.div`
  text-align: center;

  @media (min-width: 768px) {
    text-align: left;
  }
`;

const Title = styled.h2`
  font-size: 2rem;
  color: ${props => props.color};
  margin-bottom: 1rem;

  @media (min-width: 640px) {
    font-size: 2.25rem;
  }

  @media (min-width: 1024px) {
    font-size: 2.5rem;
  }
`;

const Description = styled.p`
  font-size: 1rem;
  color: #333333;
  line-height: 1.6;
  margin-bottom: 1.5rem;

  @media (min-width: 640px) {
    font-size: 1.125rem;
  }

  @media (min-width: 1024px) {
    font-size: 1.25rem;
  }
`;

const Button = styled.button<{ color: string; hoverColor: string }>`
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background-color: ${props => props.color};
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${props => props.hoverColor};
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 250px;
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  @media (min-width: 640px) {
    height: 300px;
  }

  @media (min-width: 768px) {
    flex: 1;
    height: 400px;
  }

  @media (min-width: 1024px) {
    height: 450px;
  }
`;
const InfoRowSection = ({
  title,
  description,
  buttonText,
  imageSrc,
  imageAlt,
  reverse = false,
}: InfoRowSectionProps) => {
  const { resellerInfo } = useResellerStore();

  return (
    <Section reverse={reverse}>
      <ContentWrapper>
        <Content>
          <Title color={resellerInfo.palette.primary}>{title}</Title>
          <Description>{description}</Description>
          {buttonText && (
            <Button
              color={resellerInfo.palette.primary}
              hoverColor={resellerInfo.palette.secondary || '#c0392b'}
            >
              {buttonText}
            </Button>
          )}
        </Content>
      </ContentWrapper>
      <ImageWrapper>
        <Image src={imageSrc} alt={imageAlt} layout="fill" objectFit="cover" />
      </ImageWrapper>
    </Section>
  );
};

export default InfoRowSection;
