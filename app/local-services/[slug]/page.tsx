import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LocalBooking from '@/components/LocalBooking';
import { COMPANY_AR } from '@/lib/company';
import { BLOG_POSTS, SERVICES_DATA } from '@/lib/siteData';
import { localServices } from '@/lib/localServices';
import { origin, seo } from '@/lib/seo';
import copy from './copy.json';

type Props = {params:Promise<{slug:string}>};
export const dynamicParams = false;
export const generateStaticParams = () => localServices.map(({slug})=>({slug}));

async function getPage({params}:Props) {
  const {slug} = await params;
  const item = localServices.find(x=>x.slug===slug);
  if (!item) notFound();
  const service = SERVICES_DATA.find(s=>s.slug===item.service);
  const article = BLOG_POSTS.find(p=>p.slug===item.guide);
  const content = copy[slug as keyof typeof copy];
  if (!service || !article || !content) throw new Error('Incomplete service page: '+slug);
  const description = content.heading+' راجع نقاط الفحص واطلب معاينة لخدمة '+item.title+' من المركز الفني المتخصص.';
  return {...item,...content,article,service,description};
}

export async function generateMetadata(props:Props) {
  const p = await getPage(props);
  return {...seo(p.path,p.title+' | المركز الفني المتخصص',p.description,p.image),
    keywords:[p.title,'مكافحة حشرات في '+p.area, ...p.article.tags.slice(0,2)]};
}

export default async function LocalService(props:Props) {
  const p = await getPage(props);
  const url = origin+p.path;
  const crumbs = [['الرئيسية','/'],['الخدمات','/services'],[p.title,p.path]];
  const graph = [
    {'@type':'Service','@id':url+'#service',url,name:p.title,description:p.description,
      image:origin+p.image,serviceType:p.service.title,provider:{'@id':origin+'/#localbusiness'},
      areaServed:{'@type':'Place',name:p.area}},
    {'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,path],i)=>({
      '@type':'ListItem',position:i+1,name,item:origin+path}))},
  ];
  const whatsapp = COMPANY_AR.whatsappUrl+'?text='+encodeURIComponent('السلام عليكم، أود الاستفسار عن '+p.title+' وتأكيد تغطية العنوان وتكلفة المعاينة.');
  const alt:Record<string,string> = {
    'bed-bug-treatment':'صورة مقربة لبق الفراش',
    'cockroach-ant-control':'الصرصور الألماني عن قرب',
    'gecko-lizard-control':'البرص المنزلي',
  };
  return <>
    <Header/>
    <JsonLd data={{'@context':'https://schema.org','@graph':graph}}/>
    <main lang="ar" dir="rtl" className="text-right bg-white text-[#193d33]">
      <div className="bg-[#033F2D] text-white">
        <div className="max-w-6xl mx-auto px-5 pt-7 pb-12 md:pb-16">
          <nav aria-label="مسار الصفحة" className="text-sm leading-7 text-[#d8f2ba] mb-8">
            <Link href="/">الرئيسية</Link> / <Link href="/services">الخدمات</Link> / {p.area}
          </nav>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl lg:text-5xl leading-[1.6] font-black text-white">{p.title}</h1>
              <p className="my-5 leading-8 text-white/90">حدّد مكان ظهور المشكلة واطلب من الفريق تأكيد تغطية عنوانك في {p.area} ورسوم الزيارة قبل تثبيت الموعد.</p>
              <div className="flex gap-3 flex-wrap">
                <LocalBooking service={p.service.slug} area={p.area}/>
                <a className="rounded-full border px-5 py-3 font-bold" href={whatsapp}>استفسر عبر واتساب</a>
              </div>
            </div>
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden">
              <Image src={p.image} alt={alt[p.service.slug] || 'أعمال ميدانية لفريق مكافحة الحشرات'} priority fill sizes="(min-width:768px) 520px, 95vw" className="object-cover"/>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-black leading-relaxed">{p.heading}</h2>
        <p className="max-w-4xl text-lg leading-9 my-6">{p.intro}</p>
        <ol className="grid md:grid-cols-3 gap-5">
          {p.steps.map(([label,text],i)=><li key={label} className="rounded-3xl bg-[#f3f7ef] p-6">
            <span className="inline-block bg-[#C7F268] text-[#033F2D] rounded-full px-3 py-1 font-bold">0{i+1}</span>
            <h3 className="my-4 text-xl font-black">{label}</h3>
            <p className="leading-8">{text}</p>
          </li>)}
        </ol>
        <div className="grid md:grid-cols-2 gap-8 mt-12 items-start">
          <section className="p-6 border border-green-200 rounded-3xl">
            <h2 className="text-xl leading-9 font-black">ما الذي يحدد تكلفة المعاينة في {p.area}؟</h2>
            <p className="my-4 leading-8">{p.quote}</p>
            <a className="inline-flex gap-3 flex-wrap bg-[#033F2D] text-white rounded-full px-5 py-3 font-bold" href={COMPANY_AR.phonePrimaryRaw}>اتصل بالمركز <bdi dir="ltr">{COMPANY_AR.phonePrimary}</bdi></a>
          </section>
          <section>
            <h2 className="text-2xl font-black mb-3">أسئلة قبل الحجز</h2>
            {p.faq.map(([q,a])=><details key={q} className="py-4 border-b border-green-100 leading-8">
              <summary className="font-bold cursor-pointer">{q}</summary>
              <p className="mt-3">{a}</p>
            </details>)}
          </section>
        </div>
        <nav aria-label="معلومات مرتبطة" className="mt-10 grid gap-4 text-green-800 font-bold leading-8 underline underline-offset-4">
          <Link href={'/services/'+p.service.slug}>تفاصيل الخدمة · {p.service.title}</Link>
          <Link href={'/blog/'+p.guide}>{p.article.title}</Link>
        </nav>
      </div>
    </main>
    <Footer/>
  </>;
}
