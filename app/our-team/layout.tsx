import { seo } from '@/lib/seo';
export const metadata = seo('/our-team', 'فريق المركز الفني المتخصص', 'تعرف على مسؤولي الإدارة الفنية والعمليات الميدانية في المركز وتخصصاتهم وخبراتهم.');

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
