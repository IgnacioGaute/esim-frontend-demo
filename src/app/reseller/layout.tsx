import { Providers } from '~/components';

export default function ResellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      {/* UI específica del reseller si aplica */}
      {children}
    </Providers>
  );
}
