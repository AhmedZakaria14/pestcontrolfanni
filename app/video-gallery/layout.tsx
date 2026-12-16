import { seo } from '@/lib/seo';
export const metadata = seo('/video-gallery', 'فيديوهات المركز الفني المتخصص', 'شاهد مقاطع مصورة من أعمال فريق مكافحة الحشرات والقوارض.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
