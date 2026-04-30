'use client';
import CountryPlanDetail from '~/components/CountryPlanDetail';
import { Box } from '~/components/mui';
import { useResellerSite } from '~/hooks';
import Layout from '../Layout';

const Plan = () => {
  const { resellerInfo } = useResellerSite();
  const texts = {
    deviceCompatibility: 'Verificar compatibilidad',
    startingFrom: 'Desde: ',
    breadcrumb: [
      {
        label: 'Inicio',
        url: '/reseller',
      },
      {
        label: 'Destinos',
        url: '/reseller/esim',
      },
    ],
    bundles: {
      unlimited: 'Datos ilimitados',
      unlimited_plus: 'Datos ilimitados plus',
      data_plans: 'GB de datos',
      not_bundles: 'No tenemos bundles disponibles.',
    },
    roaming: {
      roaming_in: 'Roaming en',
      roaming_out: 'Roaming fuera',
      roaming_text: 'Roaming',
    },
    duration_days: {
      day: 'día',
      days: 'días',
    },
    cart: {
      add_text: 'Agregar al carrito',
    },
    bundle_details: {
      data: {
        field: 'Datos',
        value: 'Datos ilimitados',
      },
      validity: {
        field: 'Vigencia',
        is_day: 'Día',
        is_days: 'Días',
      },
      red: {
        field: 'Red',
      },
      roaming: {
        field: 'Roaming',
        is_valid: 'Si',
        is_not_valid: 'No',
      },
      utils: {
        quick_setup: '⚙️ Configuración rápida y sencilla.',
        no_additional_charges: '🚫 Sin cargos adicionales.',
        immediate_delivery: '📦 Entrega inmediata.',
        share_internet: '👫 Puedes compartir internet con tus amigos.',
        keep_apps_number: '📱 Puedes mantener tu número de whatsapp y otras IM Apps.',
      },
    },
  };

  return (
    <Layout>
      <Box maxWidth="1440px" margin="0 auto" padding="10px 60px">
        <CountryPlanDetail texts={texts} breadcrumbColor={resellerInfo.palette.primary} />
      </Box>
    </Layout>
  );
};

export default Plan;
