import Link from 'next/link';
import { localServices } from '@/lib/localServices';

type Filter = {service?:string;parent?:string;guide?:string};
export default function LocalLinks({service,parent,guide}:Filter) {
  const items = localServices.filter(x=>(!service || x.service===service) &&
    (!parent || x.parent===parent) && (!guide || x.guide===guide));
  if (!items.length) return null;
  return <section lang="ar" dir="rtl" className="max-w-5xl mx-auto text-right px-5 my-12">
    <h2 className="text-2xl font-black text-[#033F2D] mb-5 leading-relaxed">معاينات حسب الخدمة والمنطقة</h2>
    <div className="grid sm:grid-cols-2 gap-3">
      {items.map(item=><Link key={item.slug} href={item.path} className="flex justify-between gap-2 items-center bg-[#f2f7ed] hover:bg-[#e0f5bc] text-[#033F2D] font-bold rounded-xl p-4">
        {item.title}<span aria-hidden="true">←</span>
      </Link>)}
    </div>
  </section>;
}
