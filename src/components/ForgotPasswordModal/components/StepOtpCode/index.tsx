import { MuiOtpInput } from 'mui-one-time-password-input';
import React from 'react';
import { Control, Controller } from 'react-hook-form';
import { useTranslateSite } from '~/hooks';
import { StepForgotPassword } from '..';
import { StyledOtpContainer } from './styles';

interface Props {
  control: Control<any, any>;
  onSubmit: any;
  email: string;
}

const StepOtpCode: React.FC<Props> = ({ control, onSubmit, email }) => {
  const { translate } = useTranslateSite('forgot_password_modal');
  return (
    <StepForgotPassword
      title={translate('step_two.title')}
      subTitle={`${translate('step_two.subTitle')} ${email ?? ''}`}
      onSubmit={onSubmit}
    >
      <StyledOtpContainer>
        <Controller
          name="otpCode"
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <MuiOtpInput length={6} sx={{ gap: '5px' }} onChange={onChange} value={value} />
          )}
        />
      </StyledOtpContainer>
    </StepForgotPassword>
  );
};

export default StepOtpCode;
