import { redirect } from 'next/navigation';

const DEFAULT_LOCALE = 'es';

export default function RootRedirect() {
  redirect(`/${DEFAULT_LOCALE}`);
}
