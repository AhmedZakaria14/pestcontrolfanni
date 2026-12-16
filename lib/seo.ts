import type { Metadata } from 'next';
import { COMPANY_IMAGES } from './media';
export const origin = (process.env.NEXT_PUBLIC_SITE_URL || 'https://centerpestcontrol.com').replace(/\/$/, '');
export function seo(path:string, title:string, description:string, image=COMPANY_IMAGES.logo, tags?:string[]):Metadata {
  const url = origin + path;
  const images = [new URL(image, origin).href];
  return {
    title: { absolute: title }, description, keywords: tags || [title],
    alternates: { canonical: url },
    openGraph: { url, title, description, images, locale: 'ar_EG',
      ...(tags ? {type:'article',tags} : {type:'website'}) },
    twitter: { card:'summary_large_image', title, description, images },
  };
}
