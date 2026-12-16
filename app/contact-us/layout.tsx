import { seo } from '@/lib/seo';
export const metadata = seo('/contact-us', 'تواصل مع المركز الفني المتخصص', 'اطلب معاينة لمكافحة الحشرات والقوارض في القاهرة والجيزة والشيخ زايد والقاهرة الجديدة عبر الهاتف أو واتساب.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
