'use client';

import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { Button, InputAdornment } from '@mui/material';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Box, Text } from '~/components/mui';
import { useShoppingCartActions } from '~/components/shoppingCart/hooks';
import { StyledCartEmailModalContainer, StyledContainer, StyledTextField } from './styles';

interface Props {
  translate?: any;
}

const ContinueWithEmail: React.FC<Props> = ({ translate }) => {
  const { handleCheckoutExpress } = useShoppingCartActions();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit: SubmitHandler<any> = async (data: { email: string }) => {
    handleCheckoutExpress(data.email);
  };

  return (
    <StyledCartEmailModalContainer>
      <Box width="100%">
        <Text
          textAlign="center"
          fontSize="1.8rem"
          fontWeight="700"
          color="#2874a6"
          whiteSpace="nowrap"
        >
          {translate ? translate('shopping_cart.cart_email.title_1') : 'PAGO rápido'}
        </Text>
        <Text textAlign="center" fontSize="1.20rem" fontWeight="600">
          {translate
            ? translate('shopping_cart.cart_email.title')
            : 'Es necesario para poder enviar tu eSIM'}
        </Text>
        <Text textAlign="center" fontSize="0.85rem" fontWeight="400" color=" #007bff">
          {translate
            ? translate('shopping_cart.cart_email.sub_title')
            : 'Es necesario para poder enviar tu eSIM'}
        </Text>
      </Box>
      <StyledContainer onSubmit={handleSubmit(onSubmit)}>
        <StyledTextField
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailOutlinedIcon />
              </InputAdornment>
            ),
          }}
          error={errors.email?.message ? true : false}
          {...register('email', {
            required: {
              value: true,
              message: translate
                ? translate('shopping_cart.cart_email.is_required_email')
                : 'Es necesario un email.',
            },
            pattern: {
              value: /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/,
              message: translate
                ? translate('shopping_cart.cart_email.not_valid_email')
                : 'El email debe ser valido.',
            },
          })}
        />
        <Button
          type="submit"
          sx={{
            alignSelf: 'center',
            height: '45px',
            width: '76%',
            borderRadius: '10px',
            backgroundColor: '#2874a6',
            color: '#FFF',
            ':hover': {
              backgroundColor: '#1a5a7e',
            },
            '&:disabled': {
              backgroundColor: '#D3E3F7',
            },
          }}
        >
          {translate ? translate('express_login.email.button') : 'Continuar como invitado'}
        </Button>
      </StyledContainer>
    </StyledCartEmailModalContainer>
  );
};

export default ContinueWithEmail;
