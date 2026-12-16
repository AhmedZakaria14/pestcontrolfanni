import { seo } from '@/lib/seo';
import { SERVICES_DATA } from '@/lib/siteData';
import { notFound } from 'next/navigation';

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const item = SERVICES_DATA.find(entry=>entry.slug===slug);
  if (!item) notFound();
  const title = slug === 'residential-pest-control'
    ? item.title + ' في الشيخ زايد والقاهرة الجديدة'
    : item.title;
  return seo('/services/'+slug, title, item.description.slice(0,160), item.image);
}

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
