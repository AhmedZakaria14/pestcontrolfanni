import { seo } from '@/lib/seo';
export const metadata = seo('/faqs', 'أسئلة شائعة عن مكافحة الحشرات', 'راجع إجابات أسئلة العملاء عن المعاينة والتحضير للمكافحة وزيارات المتابعة والضمان.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
