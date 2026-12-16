import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function ServiceAreas({en}:{en:boolean}) {
  return <section id="service-areas" className="bg-[#f6f8f5] py-12 px-5 scroll-mt-40">
    <h2 className="text-center text-3xl font-black text-[#033F2D]">{en?'Service areas':'مناطق الخدمة'}</h2>
    <div className="max-w-4xl mx-auto mt-7 grid sm:grid-cols-2 gap-4">
      {[
        ['sheikh-zayed','الشيخ زايد','Sheikh Zayed','فحص غرف النوم ومطابخ الفيلات ومداخل الحدائق','Bedrooms, villa kitchens and garden entrances'],
        ['new-cairo','القاهرة الجديدة','New Cairo','معاينة الشقق والتراسات ومنافذ الخدمات المشتركة','Apartments, terraces and shared access points'],
      ].map(([slug,ar,name,desc,english])=>
        <Link key={slug} href={'/areas/'+slug} className="flex gap-4 bg-[#033F2D] hover:bg-[#075c43] text-white rounded-2xl p-6">
          <MapPin className="text-[#C7F268] shrink-0"/>
          <div><strong className="text-xl">{en?name:ar}</strong>
          <p className="my-2 leading-7">{en?english:desc}</p>
          <span className="text-[#C7F268] font-bold">{en?'Explore services (Arabic) →':'تفاصيل الخدمة ←'}</span></div>
        </Link>)}
    </div>
  </section>;
}
