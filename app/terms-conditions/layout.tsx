import { seo } from '@/lib/seo';
export const metadata = seo('/terms-conditions', 'شروط الاستخدام', 'راجع شروط استخدام موقع المركز والخدمات المتاحة من خلاله.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
