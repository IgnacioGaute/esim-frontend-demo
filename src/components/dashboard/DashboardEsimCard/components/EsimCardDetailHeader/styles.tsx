import styled from '@emotion/styled';

export const StyledEsimCardFlag = styled(({ ...otherProps }) => <img {...otherProps} />)`
  border: 2px solid white;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  object-fit: cover;
`;
