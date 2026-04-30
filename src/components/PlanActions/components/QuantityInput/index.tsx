import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import RemoveOutlinedIcon from '@mui/icons-material/RemoveOutlined';
import { Button, Stack, TextField } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useQuantityInput } from './hooks';
import { StyledQuantityContainer } from './styles';

interface Props {}

const useStyles = makeStyles({
  input: {
    '& input[type=number]': {
      '-moz-appearance': 'textfield',
    },
    '& input[type=number]::-webkit-outer-spin-button': {
      '-webkit-appearance': 'none',
      margin: 0,
    },
    '& input[type=number]::-webkit-inner-spin-button': {
      '-webkit-appearance': 'none',
      margin: 0,
    },
  },
});

const QuantityInput: React.FC<Props> = () => {
  const { bundleQuantity, handleAddQuantity, handleRestQuantity, handleBundleQuantity } =
    useQuantityInput();
  const classes = useStyles();

  return (
    <StyledQuantityContainer>
      <Button onClick={handleRestQuantity}>
        <RemoveOutlinedIcon />
      </Button>
      <Stack width="40%" height="100%">
        <TextField
          fullWidth
          value={bundleQuantity <= 0 ? 1 : bundleQuantity}
          type="number"
          onChange={(e: any) => handleBundleQuantity(parseInt(e.target.value))}
          className={classes.input}
          InputProps={{
            inputProps: {
              type: 'number',
              style: { textAlign: 'center' },
            },
            sx: {
              height: '45px',
            },
          }}
          sx={{ border: 'none', '& fieldset': { border: 'none' } }}
        />
      </Stack>
      <Button onClick={handleAddQuantity}>
        <AddOutlinedIcon />
      </Button>
    </StyledQuantityContainer>
  );
};

export default QuantityInput;
