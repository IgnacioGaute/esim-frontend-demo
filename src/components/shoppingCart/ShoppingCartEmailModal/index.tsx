'use client';
import CloseIcon from '@mui/icons-material/Close';
import { Button, IconButton, TextField } from '@mui/material';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Box, Modal, Text } from '~/components/mui';
import { useShoppingCart } from '~/contexts';
import { useShoppingCartActions } from '../hooks';
import { StyledCartEmailModalContainer } from './styles';

interface ShoppingCartEmailModalProps {
  translate?: any;
}

const ShoppingCartEmailModal: React.FC<ShoppingCartEmailModalProps> = ({ translate }) => {
  const { isCartEmailModalOpen, handleCartEmailModal } = useShoppingCart();
  const { handleCheckoutExpress } = useShoppingCartActions();

  const handleClose = () => handleCartEmailModal(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit: SubmitHandler<any> = async (data: { email: string }) => {
    handleCheckoutExpress(data.email);
    handleCartEmailModal(false);
  };

  return (
    <Modal open={isCartEmailModalOpen} onClose={handleClose} height="50%">
      <>
        <Box>
          <IconButton sx={{ alignSelf: 'flex-end' }} onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <StyledCartEmailModalContainer>
          <Box width="100%">
            <Text textAlign="center" fontSize="1.25rem" fontWeight="600">
              {translate ? translate('shopping_cart.cart_email.title') : 'PAGO rápido'}
            </Text>
            <Text textAlign="center" fontSize="0.85rem" fontWeight="400">
              {translate
                ? translate('shopping_cart.cart_email.sub_title')
                : 'Es necesario para poder enviar tu eSIM'}
            </Text>
          </Box>
          <Box width="70%" gap="20px" component="form" onSubmit={handleSubmit(onSubmit)}>
            <TextField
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
              fullWidth
              type="submit"
              sx={{
                height: '45px',
                borderRadius: '10px',
                backgroundColor: '#17427c',
                color: '#FFF',
                ':hover': {
                  backgroundColor: '#3A80DB',
                },
                '&:disabled': {
                  backgroundColor: '#D3E3F7',
                },
              }}
            >
              {translate
                ? translate('shopping_cart.cart_email.keep_shopping')
                : 'Continuar como invitado'}
            </Button>
          </Box>
        </StyledCartEmailModalContainer>
      </>
    </Modal>
  );
};

export default ShoppingCartEmailModal;
