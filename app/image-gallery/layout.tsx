import { seo } from '@/lib/seo';
export const metadata = seo('/image-gallery', 'معرض صور أعمال المكافحة', 'شاهد صور فريق المركز أثناء تنفيذ أعمال مكافحة الحشرات في المواقع المختلفة.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
