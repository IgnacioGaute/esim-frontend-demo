import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import Text from '../mui/Text';

export const StyledPlanDetailSection = styled(({ ...otherProps }) => (
  <Stack component="section" {...otherProps} />
))`
  font-family: 'Montserrat', sans-serif;
  gap: 30px;
  flex-direction: row;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  @media (max-width: 568px) {
    height: 100%;
  }
`;

export const StyledPlanDetailSection2 = styled(({ ...otherProps }) => (
  <Stack component="section" {...otherProps} />
))`
  overflow-x: hidden;
  padding: 20px;
  width: 100%;
  box-shadow: 0px 0px 5px 1px rgba(0, 0, 0, 0.5);
  border-radius: 15px;
  min-height: 100%;
  max-height: 100%;
  gap: 10px;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 20px 0px;
  }

  @media (max-width: 568px) {
    gap: 10px;
  }

  @media (max-width: 468px) {
   width: auto;
  }
}
`;

export const StyledPlanDetailImg = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 30%;
  /*height: 700px;*/
  border-radius: 15px;
  object-fit: cover;

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const StyledPlanDetailCardPrice = styled(({ ...otherProps }) => <div {...otherProps} />)`
  width: 100%;
  max-width: 200px;
  background-color: white;
  border: 2px solid lightblue;
  border-radius: 15px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  font-weight: 550;

  p {
    margin: 5px 0;
    font-size: 1em;
  }

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

export const ResponsivePlanDetailImg = styled(({ ...otherProps }) => <img {...otherProps} />)`
  display: none;

  @media (max-width: 768px) {
    display: block;
    width: 500px;
    height: 150px;
    object-fit: cover;
    margin: -60px 0;
    margin-left: -40px;
  }
`;

export const StyledPlanDetailImgFlag = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 60px;
  height: 60px;
  border: 4px solid white;
  border-radius: 50%;
  object-fit: cover;
`;

export const StyledPlanDetailP = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-size: 1.75rem;
  text-align: center;
  font-weight: 600;
`;

export const StyledPlanDetailP2 = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-size: 1.3rem;
  color: gray;
  display: flex;
  align-items: center;
  justify-content: center;
  @media (max-width: 768px) {
    font-size: 20px;
  }
`;
export const StyledPlanDetailP3 = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-size: 1.525rem;
  font-weight: 600;
  color: ${props => props.resellerColor || '#2874a6'};
  @media (max-width: 768px) {
    font-size: 20px;
  }
`;
export const StyledPlanDetailContainer = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  gap: 20px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const StyledQuantityAddTocCartContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  flex-direction: row;
  width: 100%;
  max-height: 45px;
  gap: 20px;


  @media(max-width: 768px) {
    flex-direction: column;
    height: auto;
    max-height: none;
    gap: 5px;

  }
}
`;

export const StyledAddTocCartContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  width: 70%;
  
  @media(max-width: 768px) {
  width: 100%;
  }
}
`;
export const StyledPlanDetailStack = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  max-height: 20%;
  align-items: center;

  @media(max-width: 768px) {
      flex-direction: column;
      justify-content: center;
      align-items: center;

  }
}
`;
export const StyledHeaderContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
}
`;
export const StyledPlanDetailPContainer = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  @media (max-width: 768px) {
  }
`;
