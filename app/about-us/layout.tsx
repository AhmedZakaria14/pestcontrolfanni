import { seo } from '@/lib/seo';
export const metadata = seo('/about-us', 'عن المركز الفني المتخصص', 'تعرف على فريق المركز وخبراته في فحص ومكافحة الحشرات والقوارض للمنازل والشركات في مصر.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
