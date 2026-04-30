import React, { ReactNode } from 'react';
import { Text } from '~/components';
import { useTranslateSite } from '~/hooks';
import { StyledButton, StyledChildrenBox, StyledChildrenTitleBox, StyledTitle } from './styles';

interface Props {
  children: ReactNode;
  title: string;
  subTitle: string;
  onSubmit: any;
}

const StepForgotPassword: React.FC<Props> = ({ children, title, subTitle, onSubmit }) => {
  const { translate } = useTranslateSite('forgot_password_modal');

  return (
    <>
      <StyledChildrenTitleBox>
        <StyledTitle>{title}</StyledTitle>
        <Text fontSize="1.1rem" textAlign="center">
          {subTitle}
        </Text>
      </StyledChildrenTitleBox>
      <StyledChildrenBox onSubmit={onSubmit}>
        {children}
        <StyledButton type="submit">{translate('step_button')}</StyledButton>
      </StyledChildrenBox>
    </>
  );
};

export default StepForgotPassword;
