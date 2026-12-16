import { seo } from '@/lib/seo';
export const metadata = seo('/pricing-plan', 'أسعار وباقات مكافحة الحشرات', 'قارن باقات المركز وخدمات المكافحة المتضمنة لكل نوع من العقارات قبل طلب عرض سعر.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
