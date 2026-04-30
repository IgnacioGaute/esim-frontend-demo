import styled from '@emotion/styled';
import Link from 'next/link';

export const StyledDestinationButton = styled('button', {
  shouldForwardProp: prop => prop !== '$bg',
})<{ $bg?: string }>`
  font-family: 'Montserrat';
  width: 350px;
  padding: 10px 20px;
  background-color: ${({ $bg }) => $bg ?? '#2874a6'};
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-size: 20px;

  &:hover {
    background-color: #4e8cff;
  }

  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 600px) {
    width: 100%;
    font-size: 20px;
    padding: 8px 16px;
  }
`;

export const StyledDestinationButtonLink = styled(Link)`
  text-decoration: none;
`;
