import React from 'react';
import { Control } from 'react-hook-form';
import { FormInputController } from '~/components';
import { useTranslateSite } from '~/hooks';
import { StepForgotPassword } from '..';

interface Props {
  control: Control<any, any>;
  onSubmit: any;
}

const StepEmail: React.FC<Props> = ({ control, onSubmit }) => {
  const { translate } = useTranslateSite('forgot_password_modal');

  return (
    <StepForgotPassword
      title={translate('step_one.title')}
      subTitle={translate('step_one.subTitle')}
      onSubmit={onSubmit}
    >
      <FormInputController
        options={{ required: true }}
        control={control}
        name="email"
        label="Email"
        type="text"
      />
    </StepForgotPassword>
  );
};

export default StepEmail;
