'use client';

import React from 'react';
import { Control } from 'react-hook-form';
import { FormInputController } from '~/components';
import { useTranslateSite } from '~/hooks';
import { StepForgotPassword } from '..';

interface Props {
  control: Control<any, any>;
  onSubmit: any;
  getValues: any;
}

const StepNewPassword: React.FC<Props> = ({ control, onSubmit, getValues }) => {
  const { translate } = useTranslateSite('forgot_password_modal');

  return (
    <StepForgotPassword
      title={translate('step_three.title')}
      subTitle={translate('step_three.subTitle')}
      onSubmit={onSubmit}
    >
      <FormInputController
        options={{
          required: true,
          minLength: {
            value: 8,
            message: translate('step_three.input_error_messages.password_length'),
          },
          validate: (value: string) => {
            const v = String(value ?? '');
            if (!/[A-Z]/.test(v))
              return translate('step_three.input_error_messages.password_uppercase');
            if (!/\d/.test(v))
              return translate('step_three.input_error_messages.password_number');
            return true;
          },
        }}
        control={control}
        name="newPassword"
        label="Password"
        type="password"
      />

      <FormInputController
        options={{
          required: true,
          minLength: {
            value: 8,
            message: translate('step_three.input_error_messages.password_verify_length'),
          },
          validate: (value: string) => {
            const { newPassword } = getValues();
            return newPassword === value
              || translate('step_three.input_error_messages.password_match');
          },
        }}
        control={control}
        name="confirmPassword"
        label="Confirm password"
        type="password"
      />
    </StepForgotPassword>
  );
};

export default StepNewPassword;
