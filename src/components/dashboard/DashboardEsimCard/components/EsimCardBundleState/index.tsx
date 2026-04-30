import React from 'react';
import { Chip } from '~/components/mui';
import { useTranslateSite } from '~/hooks';

interface Props {
  state: string;
}

type Colors = 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';

const EsimCardBundleState: React.FC<Props> = ({ state }) => {
  const { translate } = useTranslateSite('user_dashboard');

  const statesAndColors = [
    {
      state: 'processing',
      showState: translate('esim_card.status.processing'),
      color: 'primary',
    },
    {
      state: 'queued',
      showState: translate('esim_card.status.queued'),
      color: 'success',
    },
    {
      showState: translate('esim_card.status.active'),
      state: 'active',
      color: 'success',
    },
    {
      state: 'depleted',
      showState: translate('esim_card.status.depleted'),
      color: 'error',
    },
    {
      state: 'expired',
      showState: translate('esim_card.status.expired'),
      color: 'error',
    },
    {
      showState: translate('esim_card.status.revoked'),
      state: 'revoked',
      color: 'error',
    },
  ];

  const findStatAndColor = statesAndColors.find(item => item.state === state);

  return (
    <Chip label={findStatAndColor?.showState} color={`${findStatAndColor?.color}` as Colors} />
  );
};

export default EsimCardBundleState;
