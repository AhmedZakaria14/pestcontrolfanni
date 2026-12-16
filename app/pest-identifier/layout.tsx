import { seo } from '@/lib/seo';
export const metadata = seo('/pest-identifier', 'دليل التعرف على الآفات المنزلية بالصور', 'قارن شكل الحشرة التي وجدتها بصور الآفات المنزلية وحدد العلامات التي تحتاج إلى فحص.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
