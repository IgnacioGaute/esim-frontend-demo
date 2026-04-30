import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  AccordionDetails,
  AccordionSummary,
  Divider,
  Accordion as MuiAccordion,
  Skeleton,
} from '@mui/material';
import React from 'react';
import Text from '../Text';

interface Props {
  children: React.ReactNode;
  loading?: boolean;
  accordionTitle: string;
  disabled?: boolean;
  expanded?: boolean;
  onChange?: (event: React.SyntheticEvent, newExpanded: boolean) => void;
  sx?: any;
}

const Accordion: React.FC<Props> = ({
  children,
  loading = false,
  accordionTitle,
  disabled = false,
  expanded,
  onChange,
}) => {
  return (
    <MuiAccordion expanded={expanded} onChange={onChange}>
      <AccordionSummary
        sx={{ borderBottom: '1px solid lightgrey' }}
        disabled={loading || disabled}
        expandIcon={
          loading ? <Skeleton variant="circular" width={25} height={25} /> : <ExpandMoreIcon />
        }
        aria-controls="panel1-content"
        id="panel1-header"
      >
        {loading ? (
          <Skeleton variant="rectangular" width={200} height={25} />
        ) : (
          <Text fontWeight="600" fontSize="1.1rem">
            {accordionTitle}
          </Text>
        )}

        <Divider orientation="horizontal" sx={{ margin: '10px 0px' }} />
      </AccordionSummary>
      <AccordionDetails>{children}</AccordionDetails>
    </MuiAccordion>
  );
};

export default Accordion;
