import { Box } from '../mui';
import EsimSectionOne from './components/EsimSectionOne';
import EsimSectionTrhee from './components/EsimSectionThree';
import EsimSectionTwo from './components/EsimSectionTwo';

const EsimSectionInfo = () => {
  return (
    <Box marginTop="40px">
      <EsimSectionOne />
      <EsimSectionTwo />
      <EsimSectionTrhee />
    </Box>
  );
};

export default EsimSectionInfo;
