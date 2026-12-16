import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import RelatedPosts from '@/components/RelatedPosts';
import LocalLinks from '@/components/LocalLinks';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { BLOG_POSTS } from '@/lib/siteData';
import { origin, seo } from '@/lib/seo';
import ArticleComments from '@/components/ArticleComments';
import LegacyPost from './LegacyPost';
import art from './illustrations.json';
import css from './guide.module.css';

type Props = { params: Promise<{slug:string}> };
export const dynamicParams = false;
export const generateStaticParams = () => BLOG_POSTS.map(({slug}) => ({slug}));
function find(slug:string) {
  return BLOG_POSTS.find(p => p.slug === slug) ?? notFound();
}
export async function generateMetadata({params}:Props) {
  const p = find((await params).slug);
  return seo('/blog/'+p.slug,p.title,p.excerpt,p.image,p.tags);
}
function paragraph(text:string) {
  return <p key={text}>{text.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part,i)=>{
    const link = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    return link ? <Link key={i} href={link[2]}>{link[1]}</Link> : part;
  })}</p>;
}
export default async function Page({params}:Props) {
  const p = find((await params).slug);
  const media = art[p.slug as keyof typeof art];
  const legacyDates:Record<string,string> = {
    'kitchen-cockroaches-elimination-guide':'2026-01-15',
    'bed-bugs-early-signs-summer':'2026-01-20',
    'termite-early-warning-signs-egypt':'2026-01-28',
  };
  const body = media ? readFileSync(join(process.cwd(),'content','guides',p.slug+'.txt'),'utf8').trim() : p.content;
  const [lead,...sections] = body.split(/^## /m).map(block=>block.trim().split(/\n+/));
  const url = origin+'/blog/'+p.slug;
  const images = media ? [p.image, media.second] : [p.image];
  const publisher = {'@id':origin+'/#localbusiness'};
  const graph = [
    {'@type':'BlogPosting', '@id':url+'#article',isPartOf:{'@id':origin+'/blog#blog'},headline:p.title, description:p.excerpt, inLanguage:'ar-EG',
      mainEntityOfPage:url, url, image:images.map(src=>new URL(src,origin).href), datePublished:media?'2026-12-16':legacyDates[p.slug],
      author:publisher,publisher,keywords:p.tags,articleSection:p.category,
      wordCount:body.replace(/^## .*$/gm,'').trim().split(/\s+/).length},
    {'@type':'BreadcrumbList',itemListElement:['الرئيسية','المدونة',p.title].map((name,i)=>({
      '@type':'ListItem',position:i+1,name,item:[origin+'/',origin+'/blog',url][i]}))}
  ];
  if (!media) return <>
    <JsonLd data={{'@context':'https://schema.org','@graph':graph}}/>
    <LegacyPost params={params}/>
  </>;
  return <>
    <Header/>
    <JsonLd data={{'@context':'https://schema.org','@graph':graph}}/>
    <main className={css.page} dir="rtl" lang="ar">
      <div className={css.hero}>
        <nav><Link href="/">الرئيسية</Link> / <Link href="/blog">المدونة</Link> / {p.category}</nav>
        <h1>{p.title}</h1>
        <div>{p.author} · <time dateTime="2026-12-16">{p.date}</time> · {p.readTime}</div>
      </div>
      <div className={css.grid}>
        <aside id="contents"><nav aria-label="فهرس المقال">
          <strong>محتويات المقال</strong>
          {sections.map(([heading],i)=><a key={i} href={'#part-'+(i+1)}>{heading}</a>)}
        </nav></aside>
        <article>
          <div className={css.answer}><b>الخلاصة</b>{p.excerpt}</div>
          {lead.map(paragraph)}
          {sections.map(([heading,...lines],i)=>{
            const index = i===0 ? 0 : i===Math.floor(sections.length/2) ? 1 : -1;
            const caption = index===0 ? media.alt : media.caption;
            return <section key={heading}>
              <h2 id={'part-'+(i+1)}>{heading}</h2>
              {lines.map(paragraph)}
              {index>=0 && <figure>
                <div><Image src={images[index]} alt={caption} fill sizes="(max-width: 800px) 94vw, 740px" style={{objectFit:'contain'}}/></div>
                <figcaption>{caption}</figcaption>
              </figure>}
              {i%3===2 && <a className={css.back} href="#contents">↑ العودة للفهرس</a>}
            </section>;
          })}
          <div className={css.answer}><b>للمراجعة والتوسع</b>
            <a href={media.source}>مرجع إرشادي باللغة الإنجليزية · {new URL(media.source).hostname}</a>
            <div>{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
          </div>
          <Link href="/blog">كل أدلة المكافحة والوقاية</Link>
          <div className={css.cta}>تحتاج معاينة في الشيخ زايد أو القاهرة الجديدة؟ <Link href="/contact-us">تواصل مع الفريق</Link></div>
        </article>
      </div>
      <ArticleComments key={p.slug} slug={p.slug}/>
      <LocalLinks guide={p.slug} />
      <RelatedPosts posts={BLOG_POSTS} slug={p.slug}/>
      </main>
    <Footer/>
  </>;
}
