'use client';
import { createPortal } from 'react-dom';
import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import BookingModal from './BookingModal';

export default function LocalBooking({area,service}:{area:string;service:string}) {
  const [open,setOpen] = useState(false);
  const {siteData} = useLanguage();
  const title = siteData.services.find(item=>item.slug===service)?.title;
  return <>
    <button className="bg-[#C7F268] hover:bg-white text-[#033F2D] rounded-full px-6 py-3 font-bold cursor-pointer"
      type="button" onClick={()=>setOpen(true)}>اطلب معاينة</button>
    {open && createPortal(<BookingModal isOpen onClose={()=>setOpen(false)} defaultArea={area} defaultService={title}/>, document.body)}
  </>;
}
