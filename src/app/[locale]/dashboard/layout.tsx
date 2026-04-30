import { setRequestLocale, unstable_setRequestLocale } from 'next-intl/server';
import LayoutDashboard from '~/components/dashboard/LayoutDashboard';
// import '../../styles/global.css';

const locales = ['en', 'es', 'br'];

export const metadata = {
  title: 'Mi Cuenta Airtime',
  description: 'Bienvenido al Dashboard de Airtime',
};

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function DashboardLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: any;
}) {
  unstable_setRequestLocale(locale);
  // Enable static rendering
  setRequestLocale(locale);
  return <LayoutDashboard>{children}</LayoutDashboard>;
}
