import { seo } from '@/lib/seo';
export const metadata = seo('/projects', 'مشروعات مكافحة الحشرات والقوارض', 'اطلع على حالات مكافحة الآفات في الفيلات والمخازن والوحدات السكنية وخطوات المعالجة والنتائج.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
