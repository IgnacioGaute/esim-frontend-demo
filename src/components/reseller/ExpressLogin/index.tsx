import { Stack } from '@mui/material';
import { ContinueWithEmail } from '~/components/ExpressLoginCheckout/components';
import { Box, Loader } from '~/components/mui';
import useExpressLoginStore from '~/stores/expressLoginStore';
import Layout from '../Layout';

const ExpressLogin = () => {
  const { isExpressLoginLoading } = useExpressLoginStore();
  return (
    <Layout>
      <Box width="50%" alignSelf="center" height="40vh" marginTop="50px">
        {isExpressLoginLoading ? (
          <Stack width="100%" height="100vh" justifyContent="center" alignItems="center">
            <Loader />
          </Stack>
        ) : (
          <ContinueWithEmail />
        )}
      </Box>
    </Layout>
  );
};

export default ExpressLogin;
