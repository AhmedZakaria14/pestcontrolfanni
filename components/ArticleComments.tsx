'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type PublicComment = {id:string;display_name:string;body:string;created_at:string};
export default function ArticleComments({slug,en=false}:{slug:string;en?:boolean}) {
  const [rows,setRows] = useState<PublicComment[]>([]);
  const [limit,setLimit] = useState(10);
  const [state,setState] = useState<'loading'|'ready'|'error'>('loading');
  const [sending,setSending] = useState(false);
  const [notice,setNotice] = useState('');
  const [refresh,setRefresh] = useState(0);
  useEffect(()=>{
    let active = true;
    supabase.from('blog_comments').select('id,display_name,body,created_at')
      .eq('post_slug',slug).eq('status','approved').order('created_at',{ascending:false})
      .limit(limit+1).then(({data,error})=>{
        if(!active) return;
        if(error) { setState('error'); return; }
        setRows(data);
        setState('ready');
      });
    return ()=>{active=false;};
  },[slug,limit,refresh]);

  async function send(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(sending) return;
    const form=event.currentTarget;
    const values=new FormData(form);
    const display_name=String(values.get('name')||'').trim();
    const body=String(values.get('body')||'').trim();
    if(display_name.length<2 || body.length<3 || values.get('website')){
      setNotice(en?'Check your name and comment.':'راجع الاسم ونص التعليق.');
      return;
    }
    setSending(true);
    setNotice('');
    try {
      const {error}=await supabase.from('blog_comments').insert({post_slug:slug,display_name,body});
      if(error) throw error;
      form.reset();
      setNotice(en?'Comment submitted for review.':'تم حفظ تعليقك، وسيظهر بعد موافقة الإدارة.');
    } catch {
      setNotice(en?'Submission failed. Please retry.':'تعذّر إرسال التعليق. احتفظنا بالنص لتعيد المحاولة.');
    } finally {setSending(false);}
  }
  return <section id="comments" className="max-w-3xl mx-auto px-5 py-10 text-start" dir={en?'ltr':'rtl'}>
    <h2 className="font-black text-2xl mb-5 text-[#033F2D]">{en?'Comments':'التعليقات'}</h2>
    {state==='loading' && <p>{en?'Loading…':'جارٍ تحميل التعليقات…'}</p>}
    {state==='error' && <div className="flex flex-wrap gap-3">
      <p>{en?'Comments are temporarily unavailable.':'التعليقات غير متاحة حاليًا.'}</p>
      <button onClick={()=>setRefresh(r=>r+1)} className="underline">{en?'Retry':'إعادة المحاولة'}</button>
      <a href="/contact-us" className="underline">{en?'Contact us':'تواصل معنا'}</a>
    </div>}
    {state==='ready' && <>
      {rows.slice(0,limit).map(c=><div key={c.id} className="border-b py-4 break-words">
        <strong dir="auto">{c.display_name}</strong> · <time dateTime={c.created_at}>{new Date(c.created_at).toLocaleDateString(en?'en-GB':'ar-EG')}</time>
        <p className="whitespace-pre-wrap leading-8" dir="auto">{c.body}</p>
      </div>)}
      {rows.length>limit && <button className="underline py-3" onClick={()=>setLimit(l=>l+10)}>{en?'More comments':'تعليقات أقدم'}</button>}
      <form onSubmit={send} className="mt-6 p-5 bg-[#f3f8ed] rounded-3xl space-y-4">
        <p className="leading-7">{en?'Your display name and comment will be public after approval. Omit personal contact details.':'يظهر الاسم والتعليق للزوار بعد المراجعة. لا تكتب رقم هاتفك أو عنوانك.'}</p>
        <input name="website" tabIndex={-1} autoComplete="off" hidden/>
        <label className="block">{en?'Display name':'الاسم المعروض'}
          <input required minLength={2} maxLength={60} name="name" className="block w-full bg-white rounded-xl border mt-1 p-3"/></label>
        <label className="block">{en?'Comment':'التعليق'}
          <textarea required minLength={3} maxLength={1500} name="body" rows={4} className="block w-full rounded-xl border bg-white mt-1 p-3"/></label>
        <button disabled={sending} className="bg-[#033F2D] text-white px-6 py-3 rounded-xl disabled:opacity-60">{sending?'…':en?'Submit for review':'إرسال للمراجعة'}</button>
        <p role="status">{notice}</p>
      </form>
    </>}
  </section>;
}
