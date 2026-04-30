'use client';
import React from 'react';
import { Cell, Pie, PieChart } from 'recharts';
import { Box, Text } from '~/components/mui';
import { useTranslateSite } from '~/hooks';

interface Props {
  bundle: any[];
}

const EsimCardDetailConsumeChart: React.FC<Props> = ({ bundle }) => {
  const colorAvailable = '#28a745'; // verde
  const colorExpired = '#d32f2f'; // rojo
  const colorQueued = '#0088FE'; // azul
  const { translate } = useTranslateSite();

  if (bundle.length === 0) {
    return (
      <Box width="100%" height="20vh" justifyContent="center" alignItems="center">
        <Text textAlign="center" fontWeight="300" fontSize="0.85rem">
          {translate('esim_card_detail_consume_chart.no_data')}
        </Text>
      </Box>
    );
  }

  const getDataConsumed = () => {
    return parseFloat(
      (
        parseFloat(bundle[0]?.initialQuantity.toFixed(2)) -
        parseFloat(bundle[0]?.remainingQuantity.toFixed(2))
      ).toFixed(2)
    );
  };

  const data = [
    {
      name: translate('esim_card_detail_consume_chart.total_data'),
      value: bundle[0]?.initialQuantity,
    },
    {
      name: translate('esim_card_detail_consume_chart.used_data'),
      value: bundle[0]?.remainingQuantity === bundle[0]?.initialQuantity ? 0 : getDataConsumed(),
    },
  ];

  const expiredData = [
    {
      name: 'expired',
      value: 0,
    },
    {
      name: 'expireds',
      value: 100,
    },
  ];

  const handleUnlimitedOrConsume = (consume: any) => {
    const isUnlimited = bundle[0]?.unlimited;
    return isUnlimited ? translate('bundle_details.data.value') : consume;
  };

  // 🎨 Seleccionar color del arco según el estado
  const bundleState = bundle[0]?.bundleState;
  let arcColor = colorQueued; // Estado por defecto (azul)

  if (bundleState === 'active') arcColor = colorAvailable; // Verde para activo
  if (bundleState === 'expired' || bundleState === 'depleted') arcColor = colorExpired; // Rojo para expirado/agotado

  return (
    <Box direction="row" justifyContent="space-between" height="100%">
      <Box>
        <PieChart width={200} height={100}>
          <Pie
            data={bundleState === 'expired' || bundleState === 'depleted' ? expiredData : data}
            cx={100}
            cy={100}
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {/* Si está expirada o agotada, usa el color rojo sólido */}
            {bundleState === 'expired' || bundleState === 'depleted'
              ? expiredData.map((_, index: number) => (
                  <Cell key={`cell-${index}`} fill={colorExpired} />
                ))
              : data.map((_, index: number) => <Cell key={`cell-${index}`} fill={arcColor} />)}
          </Pie>
        </PieChart>

        <Box width="200px">
          <Text textAlign="center" fontWeight="600">
            {handleUnlimitedOrConsume(
              `${
                bundle[0]?.remainingQuantity === bundle[0]?.initialQuantity
                  ? bundle[0]?.initialQuantity
                  : parseFloat(bundle[0]?.remainingQuantity.toFixed(2))
              } MB`
            )}
          </Text>
          <Text textAlign="center" fontWeight="600">
            {translate('esim_card_detail_consume_chart.remaining_data')}
          </Text>
        </Box>
      </Box>

      <Box gap="10px" marginTop="10px" justifyContent="space-between">
        <Box gap="5px">
          <Text textAlign="center" fontWeight="600">
            {handleUnlimitedOrConsume(`${bundle[0]?.initialQuantity} MB`)}
          </Text>
          <Text textAlign="center" fontWeight="500">
            {translate('esim_card_detail_consume_chart.total_data')}
          </Text>
        </Box>
        <Box gap="5px">
          <Text textAlign="center" fontWeight="600">
            {handleUnlimitedOrConsume(`${getDataConsumed()} MB`)}
          </Text>
          <Text textAlign="center" fontWeight="500">
            {translate('esim_card_detail_consume_chart.used_data')}
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default EsimCardDetailConsumeChart;
