import { seo } from '@/lib/seo';
import { TEAM_MEMBERS } from '@/lib/siteData';
import { notFound } from 'next/navigation';

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const item = TEAM_MEMBERS.find(entry=>entry.slug===slug);
  if (!item) notFound();
  return seo('/our-team/'+slug, item.name, item.bio.slice(0,160), item.image);
}

export default function Layout({children}:{children:React.ReactNode}) {
  return children;
}
