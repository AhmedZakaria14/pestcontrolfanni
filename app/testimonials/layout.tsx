import { seo } from '@/lib/seo';
export const metadata = seo('/testimonials', 'آراء عملاء المركز الفني المتخصص', 'اقرأ تجارب العملاء مع خدمات المعاينة والمعالجة والمتابعة في المركز.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
