import { seo } from '@/lib/seo';
import { PROJECTS_DATA } from '@/lib/siteData';
import { notFound } from 'next/navigation';

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const item = PROJECTS_DATA.find(entry=>entry.slug===slug);
  if (!item) notFound();
  return seo('/projects/'+slug, item.title, item.overview.slice(0,160), item.image);
}

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
