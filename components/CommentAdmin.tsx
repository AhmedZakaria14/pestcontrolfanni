'use client';

import { useState, useEffect, useCallback } from 'react';
import { BLOG_POSTS } from '@/lib/siteData';
import { supabase } from '@/lib/supabase';

const labels = {pending:'قيد المراجعة',approved:'منشورة',rejected:'مرفوضة'};
type Status = keyof typeof labels;
type Row = {id:string;display_name:string;post_slug:string;body:string;created_at:string;status:Status};
const size=15;
export default function CommentAdmin(){
  const [status,setStatus]=useState<Status>('pending');
  const [page,setPage]=useState(0);
  const [rows,setRows]=useState<Row[]>([]);
  const [count,setCount]=useState(0);
  const [busy,setBusy]=useState(true);
  const [message,setMessage]=useState('');
  const load=useCallback(async()=>{
    setBusy(true);
    setMessage('');
    const {data,error,count}=await supabase.from('blog_comments').select('*',{count:'exact'})
      .eq('status',status).order('created_at',{ascending:false}).order('id')
      .range(page*size,(page+1)*size-1);
    setRows(data??[]);
    setCount(count??0);
    if(error) setMessage('تعذّر تحميل التعليقات. تحقق من اتصال قاعدة البيانات والصلاحيات.');
    else if(!data.length && page>0) setPage(page-1);
    setBusy(false);
  },[page,status]);
  useEffect(()=>{void load();},[load]);

  async function moderate(row:Row,next:Status|'delete'){
    if(next==='delete' && !window.confirm('حذف التعليق نهائيًا؟')) return;
    setBusy(true);
    const table=supabase.from('blog_comments');
    const query=next==='delete'?table.delete():table.update({status:next});
    const {error}=await query.eq('id',row.id).eq('status',row.status).select('id').single();
    if(error){
      setMessage('لم يكتمل التغيير. حدّث القائمة ثم أعد المحاولة.');
      setBusy(false);
    }else await load();
  }
  return <section dir="rtl" className="space-y-4">
    <div className="flex flex-wrap gap-2">
      {(Object.keys(labels) as Status[]).map(key=><button key={key} disabled={busy}
        className={status===key?'bg-emerald-900 text-white rounded-xl p-3':'bg-white p-3 rounded-xl'}
        onClick={()=>{setPage(0);setStatus(key);}}>{labels[key]} {status===key && !busy && !message? '('+count+')':''}</button>)}
      <button disabled={busy} className="underline p-3" onClick={()=>void load()}>تحديث</button>
    </div>
    <p role="status">{message || (busy?'جارٍ التحديث…':!rows.length?'لا توجد تعليقات في هذا القسم.':'')}</p>
    {rows.map(row=>{
      const post=BLOG_POSTS.find(p=>p.slug===row.post_slug);
      return <article key={row.id} className="bg-white p-5 shadow-sm rounded-2xl space-y-3 break-words">
        {post?<a href={'/blog/'+post.slug+'#comments'} className="text-emerald-800 underline">{post.title}</a>:'مقال غير معروف'}
        <p><strong dir="auto">{row.display_name}</strong> · {new Date(row.created_at).toLocaleString('ar-EG')}</p>
        <p dir="auto" className="whitespace-pre-wrap leading-8">{row.body}</p>
        <div className="flex flex-wrap gap-3">
          {status!=='approved' && post && <button disabled={busy} className="bg-emerald-900 text-white rounded-lg px-4 py-3" onClick={()=>moderate(row,'approved')}>نشر</button>}
          {status!=='rejected' && <button disabled={busy} className="border rounded-lg px-4 py-3" onClick={()=>moderate(row,'rejected')}>{status==='approved'?'إلغاء النشر':'رفض'}</button>}
          <button disabled={busy} className="text-red-700 p-3" onClick={()=>moderate(row,'delete')}>حذف</button>
        </div>
      </article>;
    })}
    <div className="flex gap-5">
      {page>0 && <button disabled={busy} onClick={()=>setPage(page-1)}>السابق</button>}
      {(page+1)*size<count && <button disabled={busy} onClick={()=>setPage(page+1)}>التالي</button>}
    </div>
  </section>;
}
