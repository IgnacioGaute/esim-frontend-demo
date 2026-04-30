'use client';
import React from 'react';
import { Accordion, Box } from '~/components/mui';
import { useTranslateSite } from '~/hooks';
import { dateDayMonthYear } from '~/libs/dateDayMonthYear';
import EsimCardDetailField from '../EsimCardDetailField';
import { StyledDetailContainer } from './styles';

interface Props {
  order: {
    date: string;
    id: string;
    total: number;
    iccid: string;
  };
}

const EsimCardDetailOrden: React.FC<Props> = ({ order }) => {
  const { translate } = useTranslateSite('user_dashboard');

  return (
    <Accordion accordionTitle={translate('esim_card.detail_modal.order_details')}>
      <Box gap="20px">
        <StyledDetailContainer>
          <EsimCardDetailField
            field={translate('esim_card.detail_modal.purchase_date')}
            value={dateDayMonthYear(order.date)}
            valueChip
          />

          {order.total && (
            <EsimCardDetailField
              field={translate('esim_card.detail_modal.total_purchase')}
              value={`US$ ${order.total}`}
            />
          )}
        </StyledDetailContainer>

        {order.id && (
          <EsimCardDetailField
            field={translate('esim_card.detail_modal.order_id')}
            value={order.id}
            copyToClipboard
          />
        )}
        <EsimCardDetailField
          field={translate('esim_card.detail_modal.iccid')}
          value={order.iccid}
          copyToClipboard
        />
      </Box>
    </Accordion>
  );
};

export default EsimCardDetailOrden;
