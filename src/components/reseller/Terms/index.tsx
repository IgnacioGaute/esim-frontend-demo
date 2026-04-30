import HtmlParser from '~/components/HtmlParser';
import { Box } from '~/components/mui';
import useResellerStore from '~/stores/resellerStore';
import Layout from '../Layout';

const Terms = () => {
  const { resellerInfo } = useResellerStore();

  return (
    <Layout>
      <Box maxWidth="1440px" margin="0 auto" padding="10px 60px">
        <HtmlParser html={resellerInfo.terms_and_conditions || ''} />
      </Box>
    </Layout>
  );
};
export default Terms;
