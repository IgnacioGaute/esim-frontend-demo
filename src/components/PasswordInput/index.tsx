'use client';
import styled from '@emotion/styled';
import { LockOutlined, Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment, TextField as MuiTextField } from '@mui/material';
import React, { forwardRef, useState } from 'react';

const StyledTextField = styled(MuiTextField)`
  width: 100%;
  border-radius: 10px;

  & .MuiOutlinedInput-root {
    fieldset {
      border-radius: 10px;
    }
  }
`;

interface PasswordInputProps {
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  name?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  value?: string;
  fullWidth?: boolean;
  variant?: 'outlined' | 'filled' | 'standard';
  showStartAdornment?: boolean;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ placeholder, error, helperText, showStartAdornment = true, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => {
      setShowPassword(!showPassword);
    };

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    };

    return (
      <StyledTextField
        {...props}
        ref={ref}
        type={showPassword ? 'text' : 'password'}
        placeholder={placeholder}
        variant="outlined"
        fullWidth
        InputProps={{
          startAdornment: showStartAdornment ? (
            <InputAdornment position="start">
              <LockOutlined />
            </InputAdornment>
          ) : undefined,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password visibility"
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        error={error}
        helperText={helperText}
      />
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
