import { seo } from '@/lib/seo';
export const metadata = seo('/privacy-policy', 'سياسة الخصوصية', 'تعرف على طريقة استخدام بيانات الاتصال وطلبات الحجز وحمايتها.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
