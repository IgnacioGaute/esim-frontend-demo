import styled from '@emotion/styled';

export const StyledLanguageSwitcher = styled.div`
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
`;

export const LanguageButton = styled.button`
  border: none;
  background-color: transparent;
  color: black;
  padding: 8px 16px;
  cursor: pointer;
  border-radius: 100%;
  width: 40px;
  height: 40px;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: lightgray;
    width: 40px;
    height: 40px;
    border-radius: 100%;
  }
`;

export const LanguageList = styled.ul`
  position: absolute;
  top: 100%;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 5px;
  list-style: none;
  padding: 8px 0;
  width: 160px;
  margin: 0;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 0;
  z-index: 1;
  align-items: stretch;

  @media (max-width: 600px) {
    width: 160px;
    max-width: 200px;
    right: 0;
  }
`;

export const LanguageItem = styled.li`
  padding: 8px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  color: black;
  transition: background-color 0.2s ease;
  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.2);
  }
  flex: 1;
  font-weight: bold;
`;
export const StyledLanguageImageFlag = styled.img`
  margin-right: 10px;
  width: 20px;
  height: 20px;
  object-fit: cover;
  border-radius: 80%;
`;
