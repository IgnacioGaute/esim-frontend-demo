import styled from '@emotion/styled';
import { Box } from '../mui';

export const StyledContainerTwo = styled(({ ...otherProps }) => <div {...otherProps} />)`
  margin: 0 auto;
  font-family: 'Montserrat', sans-serif;
  display: flex;
  flex-direction: column;
`;

export const StyledTitleTwo = styled(({ ...otherProps }) => <h2 {...otherProps} />)`
  text-align: center;
  font-size: 2rem;
  margin-bottom: 40px;
  color: #16364b;
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const StyledContent = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  align-items: center;
  flex-direction: row;
  gap: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const StyledContentContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const StyledAccordion = styled(({ ...otherProps }) => <div {...otherProps} />)`
  margin-bottom: 15px;
  width: 100%;
  &:last-of-type {
    margin-right: 0;
  }

  .MuiAccordion-root {
    background-color: #f5f5f5;
    border-radius: 20px;
    box-shadow: none;

    &:before {
      display: none;
    }

    .MuiAccordionSummary-root {
      height: 80px;
      border-radius: 20px;
      background-color: #f5f5f5;
      padding: 0 16px;
      display: flex;
      border: none;

      .MuiAccordionSummary-content {
        font-weight: bold;
        color: #16364b;
      }

      .MuiAccordionSummary-expandIcon {
        color: #16364b;
      }
    }

    .MuiAccordionDetails-root {
      padding: 16px;
      color: #000;
      font-size: 0.9rem;
    }
  }
`;

export const StyledImageTwo = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 30%;
  background: linear-gradient(to bottom, #1f618d, #add8e6);
  border-radius: 15px;
  display: flex;
  justify-content: start;

  @media (max-width: 768px) {
    width: 30%;
    display: none;
  }
`;
