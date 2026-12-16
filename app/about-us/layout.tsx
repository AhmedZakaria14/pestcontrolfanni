import { seo } from '@/lib/seo';
export const metadata = seo('/about-us', 'عن المركز الفني المتخصص لمكافحة الحشرات والقوارض', 'تعرّف على المركز الفني المتخصص وخدمات فحص المنازل والفيلات والشركات في القاهرة والجيزة، وطرق طلب المعاينة والتحقق من ضمان الخدمة.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
