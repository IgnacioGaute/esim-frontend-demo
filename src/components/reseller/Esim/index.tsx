import { CountriesCatalogue } from '~/components';
import { Box } from '~/components/mui';
import Layout from '../Layout';

const Esim = () => {
  return (
    <Layout>
      <Box maxWidth="1440px" margin="0 auto" padding="10px 60px">
        <CountriesCatalogue />
      </Box>
    </Layout>
  );
};

export default Esim;
