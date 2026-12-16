import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import LocalLinks from '@/components/LocalLinks';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { COMPANY_AR } from '@/lib/company';
import { seo, origin } from '@/lib/seo';
import { PEST_IMAGES } from '@/lib/media';

const areas = [
  {
    area:'sheikh-zayed', name:'الشيخ زايد', image:'/assets/company/img2_1_16_21_2.jpg',
    description:'اطلب معاينة لمكافحة بق الفراش والصراصير والأبراص في الشيخ زايد. تعرّف على فحص غرف النوم ومطابخ الفيلات والمداخل المطلة على الحدائق.',
    heading:'هل تبدأ المعاينة من الحديقة أم من داخل الفيلا؟',
    intro:'في فيلا لها مدخل خدمة وحديقة خلفية، حدّد أول مكان ظهرت فيه المشكلة. إذا وجدت آثارًا على المرتبة، ابدأ بغرفة النوم حتى لو رأيت حشرات أخرى في الحديقة. أما إذا تكررت مشاهدة البرص عند باب المطبخ مساءً، فصورة للباب من الخارج مع الإضاءة قد تفيد أكثر من صورة عامة للفيلا.',
    notes:[
      'إذا كانت غرف النوم موزعة على طابقين، اذكر أماكن النوم الفعلية وأين تُجمع الملاءات. حدّد هل استُخدمت كنبة الصالة للنوم مؤخرًا حتى تدخل في نطاق الفحص عند الحاجة.',
      'في مطبخ متصل بغرفة غسيل، دوّن مواضع الحشرات عند خرطوم الغسالة وتحت الحوض. اسأل عن فحص المطبخ الخارجي إذا كان مستقلًا عن المبنى الرئيسي.',
      'راجع الفراغ تحت باب الحديقة وحالة السلك حول التراس. حدّد المصباح الذي تتجمع حوله الحشرات وأي أغصان تلامس الواجهة، ونسّق مع البستاني قبل قصها.',
    ],
    booking:'اذكر رقم الحي، مثل الحي الرابع أو السابع أو الحادي عشر أو السادس عشر، ونوع الوحدة وعدد الأدوار والملحقات المطلوب فحصها. إذا كان العنوان في زايد الجديدة أو 6 أكتوبر، تأكد من التغطية ورسوم الانتقال قبل اعتماد الموعد.',
    related:'villa-garden-pest-control', label:'خطة حماية الحديقة والفيلا في سبع خطوات',
  },
  {
    area:'new-cairo', name:'القاهرة الجديدة', image:'/assets/company/img5_1_16_20.jpg',
    description:'معاينة بق الفراش والصراصير والأبراص في القاهرة الجديدة والتجمع الخامس. اعرف متى تحتاج لفحص الوحدة أو تنسيق الدخول إلى منور مشترك مع إدارة العقار.',
    heading:'متى تحتاج إلى تنسيق الزيارة مع إدارة العمارة؟',
    intro:'إذا ظهرت الصراصير في مطابخ متجاورة بعد صيانة عمود الصرف، اسأل الإدارة عن إمكانية فتح غرفة الخدمات وقت المعاينة. أما عند العثور على حشرة داخل تنجيد سرير في شقة مفروشة، فالأولوية لفحص الأثاث وتتبع ما نُقل بين الغرف. حدّد ما يمكن فحصه داخل شقتك قبل طلب دخول أي مساحة مشتركة.',
    notes:[
      'قبل استلام شقة مفروشة بالتجمع الخامس، راجع حواف المرتبة وخلف لوح السرير بإذن المالك. صوّر أي أثر واضح واتفق على من يتولى المتابعة إذا تأكدت الإصابة بعد الاستلام.',
      'في مطبخ جديد بالنرجس أو بيت الوطن، احتفظ بصور فتحات التمديدات قبل تركيب الخزائن. إذا تكرر النشاط بعد الصيانة، اذكر موعدها وموقع أقرب فتحة تفتيش.',
      'في شرفات البنفسج واللوتس، راقب هل تظهر الأبراص على الواجهة فقط أم تتجاوز الشبك. افحص مسار الباب الجرار من الداخل وقارن المشاهدات بأوقات تشغيل إضاءة الشرفة.',
    ],
    booking:'حدّد المنطقة والبوابة الأقرب في التجمع الأول أو التجمع الخامس، واذكر هل الشقة أرضية بحديقة أم في طابق علوي. للعناوين في الرحاب ومدينتي والشروق، اسأل عن إمكانية الزيارة وتكلفة الانتقال ومتطلبات تصريح الدخول قبل الحجز.',
    related:'cairo-giza-pest-company', label:'كيف تقارن عروض المعاينة في القاهرة والجيزة؟',
  },
];
const pests = [
  ['مكافحة بق الفراش',PEST_IMAGES.bedBug,'bed-bug-treatment','bed-bug-control'],
  ['مكافحة الصراصير',PEST_IMAGES.cockroachGerman,'cockroach-ant-control','kitchen-cockroach-prevention'],
  ['مكافحة الأبراص',PEST_IMAGES.gecko,'gecko-lizard-control','gecko-prevention'],
];
type Props = {params: Promise<{area:string}>};
export const dynamicParams = false;
export const generateStaticParams = () => areas.map(({area})=>({area}));
async function getArea({params}:Props) {
  const {area} = await params;
  return areas.find(item=>item.area===area) ?? notFound();
}
export async function generateMetadata(props:Props) {
  const a = await getArea(props);
  return {
    ...seo('/areas/'+a.area,'مكافحة حشرات في '+a.name+' | البق والصراصير والأبراص',a.description,a.image),
    keywords: ['شركة مكافحة حشرات في '+a.name,...pests.map(([name])=>name+' في '+a.name)],
  };
}
export default async function Area(props:Props) {
  const a = await getArea(props);
  const title = 'مكافحة حشرات في '+a.name;
  return <>
    <Header/>
    <JsonLd data={{'@context':'https://schema.org','@type':'Service',name:title,
      url:origin+'/areas/'+a.area,description:a.description,provider:{'@id':origin+'/#localbusiness'},
      areaServed:{'@type':'City', name:a.name},serviceType:pests.map(([name])=>name)}}/>
    <main dir="rtl" lang="ar" className="text-right text-[#033F2D] bg-white">
      <div className="bg-[#f2f7ed] py-12 px-5 text-center">
        <Link href="/services" className="underline">خدمات المركز الفني المتخصص</Link>
        <h1 className="my-5 text-3xl md:text-5xl font-black leading-relaxed">{title}</h1>
        <p className="max-w-2xl mx-auto text-lg leading-9">{a.description}</p>
      </div>
      <div className="max-w-6xl mx-auto px-5 py-12 leading-8">
        <h2 className="text-2xl font-black leading-relaxed">{a.heading}</h2>
        <p className="mt-4 mb-9 max-w-4xl">{a.intro}</p>
        <div className="grid md:grid-cols-3 gap-6">
          {pests.map(([name,image,service,guide],i)=>
            <section key={service} className="rounded-3xl border border-green-100 overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10]"><Image src={image} alt={name} fill sizes="(max-width:768px) 94vw, 360px" className="object-cover"/></div>
              <h2 className="mx-5 mt-5 font-extrabold text-xl leading-9">{name} في {a.name}</h2>
              <p className="p-5 grow">{a.notes[i]}</p>
              <div className="flex gap-5 px-5 pb-6 font-bold underline">
                <Link href={'/services/'+service}>تفاصيل الخدمة</Link>
                <Link href={'/blog/'+guide}>دليل الوقاية</Link>
              </div>
            </section>)}
        </div>
        <p className="mt-8 leading-8">إذا امتدت المشكلة من الحديقة إلى أكثر من غرفة، راجع <Link className="underline text-emerald-800 font-bold" href="/services/residential-pest-control">خدمة مكافحة الحشرات للفيلات والمنازل</Link> لتحديد المساحات المطلوبة قبل الحجز.</p>
        <LocalLinks parent={a.area} />
        <section className="bg-[#033F2D] text-white rounded-3xl my-10 p-6 md:p-10">
          <h2 className="text-2xl font-black text-white">ما المعلومات المطلوبة قبل حجز المعاينة؟</h2>
          <p className="my-5">{a.booking}</p>
          <div className="flex flex-wrap gap-4 font-bold">
            <a className="bg-[#C7F268] text-[#033F2D] rounded-full px-5 py-2" href={COMPANY_AR.phonePrimaryRaw}>اتصل بالمركز</a>
            <a className="rounded-full border px-5 py-2" href={COMPANY_AR.whatsappUrl}>تواصل عبر واتساب</a>
          </div>
        </section>
        <Link className="font-bold underline" href={'/blog/'+a.related}>{a.label}</Link>
      </div>
    </main>
    <Footer/>
  </>;
}
