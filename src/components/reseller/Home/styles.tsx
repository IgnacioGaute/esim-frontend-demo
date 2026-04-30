import styled from '@emotion/styled';
import { Box, Text } from '~/components/mui';

export const StyledResellerHomeContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  flex-direction: row;
  font-family: Montserrat;
  height: 100%;
  @media (max-width: 768px) {
    flex-direction: row;
  }
`;

export const StyledResellerHomeMainContentContainer = styled(({ ...otherProps }) => (
  <Box {...otherProps} />
))`
  width: 100%;
  padding: 20px;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 768px) {
    align-self: center;
    margin-top: 80px;
    width: 80%;
    padding: 2rem 20px;
  }
`;

export const StyledResellerHomeMainContent = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  gap: 40px;
  width: 50%;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

// export const StyledResellerHomeHeading = styled(({ ...otherProps }) => <Text {...otherProps} />)`
//   font-family: 'Montserrat';
//   font-weight: bold;
//   color: red;
//   font-size: 2rem;
// `;

// export const StyledResellerHomeHeading = styled.p<{ resellerPalette: ResellerInfo }>`
//   font-family: 'Montserrat';
//   font-weight: bold;
//   font-size: 2rem;
//   color: ${props => (props.resellerPalette ? '#312e81' : '#D70E3B')};

//   // @media (min-width: 768px) {
//   //   flex-direction: ${props => (props.reverse ? 'row-reverse' : 'row')};
//   //   justify-content: space-between;
//   //   gap: 4rem;
//   //   // padding: 4rem 3rem;
//   // }

//   // @media (min-width: 1024px) {
//   //   // padding: 5rem 4rem;
//   // }
// `;

// export const StyledResellerText = styled.span<{
//   fontWeight?: string;
//   fontSize?: string;
//   color?: string;
//   underline?: boolean;
// }>`
//   font-family: 'Montserrat';
//   font-weight: ${props => props.fontWeight || 'normal'};
//   font-size: ${props => props.fontSize || '1rem'};
//   color: ${props => props.color || '#000'};
//   text-decoration: ${props => (props.underline ? 'underline' : 'none')};
// `;

// export const StyledResellerHomeHeading = styled(({ ...otherProps }) => <Text {...otherProps} />)`
//   font-family: 'Montserrat';
//   font-weight: bold;
//   color: red;
//   font-size: 2rem;
// `;

export const StyledResellerText = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-family: 'Montserrat';
  font-weight: ${props => props.fontWeight || 'normal'};
  color: ${props => props.color || '#000'};
  font-size: ${props => props.fontSize || '1rem'};
  text-decoration: ${props => (props.underline ? 'underline' : 'none')};
`;
