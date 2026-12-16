import Link from 'next/link';

const observations = [
  ['نمل على رخامة المطبخ بعد الري', 'صوّر المسار من أقرب شباك إلى الرخامة، وحدّد هل يبدأ النشاط بعد تشغيل رشاش بعينه. تساعد المقارنة في تحديد الحاجة إلى فحص حوض الزراعة مع المطبخ.'],
  ['صراصير في مطبخ التحضير', 'حدّد هل تظهر الحشرات في مفصلات الخزائن أم قرب باب الخدمة فقط. اذكر إن كان المطبخ متصلًا بغرفة الغسيل أو بمخزن خارجي.'],
  ['أبراص عند باب التراس', 'راقب موضعها عند تشغيل الإنارة مساءً. فرّق بين مشاهدتها على السور ودخولها من أسفل الباب حتى يتحدد نطاق فحص الواجهة.'],
];

export default function VillaInspection({onBook}:{onBook:()=>void}) {
  return <section className="space-y-6 leading-8 text-[#28483d]">
    <h2 className="text-2xl font-black leading-relaxed text-[#033F2D]">أين تبدأ معاينة الفيلا؟</h2>
    <div className="grid gap-3">
      {observations.map(([title,description])=>
        <div key={title} className="p-5 rounded-2xl bg-[#f4f8ef] border-s-4 border-[#9fcf4a]">
          <h3 className="font-bold text-lg text-[#033F2D]">{title}</h3>
          <p className="mt-1">{description}</p>
        </div>)}
    </div>
    <h2 className="text-2xl font-black leading-relaxed text-[#033F2D]">ما الذي يحدد سعر مكافحة الحشرات للفيلات؟</h2>
    <p>قد تتساوى مساحة فيلتين وتختلف تكلفة المعاينة. في الأولى قد تقتصر المشكلة على خزانة تحت الحوض، وفي الثانية قد تمتد بين مطبخين وملحق وحديقة. عند طلب السعر اذكر عدد الأدوار المستخدمة، ومساحة الحديقة بشكل منفصل، وأماكن تكرار المشاهدات. اسأل عن البنود المشمولة في السعر وتكلفة المتابعة قبل تأكيد الحجز.</p>
    <div className="bg-[#033F2D] text-white p-6 rounded-3xl">
      <h3 className="font-bold text-xl text-white">جهّز طلب المعاينة</h3>
      <p className="my-3">مثال لما تكتبه في خانة الملاحظات</p>
      <blockquote className="border-s-2 border-[#C7F268] ps-4">فيلا من دورين بحديقة. يظهر النمل عند باب المطبخ بعد الري، ولم نلاحظ نشاطًا في الدور العلوي. نحتاج إلى فحص المدخل وحوض الزرع المجاور ومعرفة تكلفة المتابعة.</blockquote>
      <button type="button" onClick={onBook} className="bg-[#C7F268] text-[#033F2D] px-6 py-3 font-bold mt-5 rounded-full cursor-pointer">اطلب معاينة للفيلا</button>
    </div>
    <h2 className="text-2xl font-black leading-relaxed text-[#033F2D]">أسئلة قبل الزيارة</h2>
    <details className="border-b pb-4">
      <summary className="font-bold cursor-pointer">هل تشمل الزيارة الحديقة والجراج؟</summary>
      <p>حدّد المساحات المطلوبة عند الحجز. في <Link className="underline" href="/areas/sheikh-zayed">فيلات الشيخ زايد</Link> التي لها مدخل خدمة مستقل، اذكر مكانه وإمكانية فتحه وقت الزيارة. إذا كانت الحديقة مشتركة مع وحدات أخرى، نسّق دخول الجزء المشترك مع الإدارة أولًا.</p>
    </details>
    <details className="border-b pb-4">
      <summary className="font-bold cursor-pointer">كيف أرتّب المعاينة داخل كمبوند؟</summary>
      <p>عند طلب <Link className="underline" href="/areas/new-cairo">معاينة في القاهرة الجديدة</Link> اذكر اسم التجمع والبوابة الأقرب في الطلب الخاص. اسأل الإدارة عن تصريح الدخول، وحدّد من يملك مفتاح غرفة الخدمات إذا تكررت المشكلة قربها.</p>
    </details>
    <details className="border-b pb-4">
      <summary className="font-bold cursor-pointer">هل يحتاج المنزل إلى زيارة ثانية؟</summary>
      <p>يعتمد القرار على نوع الآفة ونتيجة الفحص. اتفق على موعد لمراجعة النقاط التي ظهر فيها النشاط، وسجّل عدد المشاهدات في الوقت نفسه من اليوم. إذا ظهرت آثار في غرفة جديدة، أبلغ الفريق بموقعها وتاريخ ظهورها.</p>
    </details>
    <nav aria-label="أدلة ومشروعات الفيلات" className="grid gap-3 font-bold text-emerald-800 underline underline-offset-4">
      <Link href="/projects/residential-villa-protection-cairo">كيف عولجت مشكلة النمل والصراصير في فيلا بالتجمع الخامس؟</Link>
      <Link href="/blog/villa-garden-pest-control">سبع خطوات لحماية الحديقة والفيلا بين الزيارات</Link>
    </nav>
  </section>;
}
