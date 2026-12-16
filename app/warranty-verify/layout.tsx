import { seo } from '@/lib/seo';
export const metadata = seo('/warranty-verify', 'التحقق من ضمان مكافحة الحشرات', 'تحقق من بيانات ضمان الخدمة الصادر عن المركز الفني المتخصص.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
