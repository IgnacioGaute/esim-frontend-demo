'use client';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { IconButton } from '@mui/material';
import React from 'react';
import { Box, Chip } from '~/components/mui';
import { useNotification, useTranslateSite } from '~/hooks';
import {
  StyledDetailContainer,
  StyledHeaderDetail,
  StyledHeaderDetailValue,
  StyledOrdenDetailContainer,
} from './styles';

interface Props {
  field?: string;
  value: any;
  valueChip?: boolean;
  copyToClipboard?: boolean;
}

const EsimCardDetailField: React.FC<Props> = ({
  field,
  value,
  copyToClipboard = false,
  valueChip = false,
}) => {
  const { translate } = useTranslateSite();
  const { notification } = useNotification();

  const handleCopyToClipboard = (value: any) => {
    const notificationMessage = field
      ? `${field} ${translate('esim_card_detail.field_copied')}`
      : translate('esim_card_detail.copied_to_clipboard');
    navigator.clipboard.writeText(value);
    notification(notificationMessage, { variant: 'success' });
  };

  return (
    <StyledDetailContainer>
      <StyledOrdenDetailContainer>
        {field && <StyledHeaderDetail>{field}</StyledHeaderDetail>}
        {valueChip ? (
          <Chip label={value} color="success" />
        ) : (
          <StyledHeaderDetailValue>{value}</StyledHeaderDetailValue>
        )}
      </StyledOrdenDetailContainer>
      {copyToClipboard && (
        <Box>
          <IconButton onClick={() => handleCopyToClipboard(value)}>
            <ContentCopyIcon />
          </IconButton>
        </Box>
      )}
    </StyledDetailContainer>
  );
};

export default EsimCardDetailField;
