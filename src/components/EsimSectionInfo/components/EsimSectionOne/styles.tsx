import styled from '@emotion/styled';

export const StyledContainerEsim = styled(({ ...otherProps }) => <div {...otherProps} />)`
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  font-family: 'Montserrat', sans-serif;
`;

export const StyledContainerEsimSection = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  flex-direction: row;
  background-color: #fff;
  border: 1px solid lightgray;
  border-radius: 10px;
  margin-bottom: 20px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    flex-direction: row;
    margin-bottom: 40px;
  }
`;

export const StyledContainerEsimSection2 = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 10px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledImage = styled(({ ...otherProps }) => <img {...otherProps} />)`
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  margin: 0;

  @media (max-width: 868px) {
    width: 50%;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const StyledHeading = styled(({ ...otherProps }) => <h2 {...otherProps} />)`
  font-size: 1.5em;
  text-align: center;
  margin: 0;
  color: #283073;

  @media (max-width: 768px) {
    font-size: 1.25rem;
    width: 100%;
  }
`;

export const StyledParagraph = styled(({ ...otherProps }) => <p {...otherProps} />)`
  font-size: 1em;
  color: #283073;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 1em;
  }
`;
