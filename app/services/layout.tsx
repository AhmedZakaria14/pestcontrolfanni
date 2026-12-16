import { seo } from '@/lib/seo';
export const metadata = seo('/services', 'خدمات مكافحة الحشرات بالشيخ زايد والقاهرة الجديدة', 'استكشف خدمات مكافحة بق الفراش والصراصير والأبراص والنمل الأبيض والقوارض في المنازل والمنشآت.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
