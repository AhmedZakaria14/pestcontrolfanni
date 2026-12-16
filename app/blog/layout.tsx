import { seo } from '@/lib/seo';
export const metadata = seo('/blog', 'مدونة مكافحة الحشرات في الشيخ زايد والقاهرة الجديدة', 'أدلة عملية عن بق الفراش والصراصير والأبراص والنمل والناموس وحماية الفيلات واختيار شركة مكافحة في القاهرة والجيزة.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
