import { keyframes, styled } from '@mui/material';

const spinAnimation = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const pathAnimation = keyframes`
  0% {
    stroke-dasharray: 0, 580, 0, 0, 0, 0, 0, 0, 0;
  }
  50% {
    stroke-dasharray: 0, 450, 10, 30, 10, 30, 10, 30, 10;
  }
  100% {
    stroke-dasharray: 0, 580, 0, 0, 0, 0, 0, 0, 0;
  }
`;

export const StyledSvgLoader = styled(({ ...otherProps }: any) => <svg {...otherProps} />)`
  width: 200px;
  height: 200px;
  transform-origin: 100px 100px;
  animation: 1.4s linear infinite ${spinAnimation};
`;

export const StyledPlane = styled(({ ...otherProps }: any) => <path {...otherProps} />)``;

export const StyledPath = styled(({ ...otherProps }: any) => <path {...otherProps} />)`
  stroke: #ffffff;
  animation: 1.4s ease-in-out infinite ${pathAnimation};
`;
