import Link from 'next/link';
import { related } from '@/lib/blogTopics';
import type { BlogPost } from '@/lib/siteData';

export default function RelatedPosts({posts,slug,en=false}:{posts:BlogPost[];slug:string;en?:boolean}) {
  return <section className="max-w-5xl mx-auto px-5 pb-16" aria-labelledby="related-title">
    <h2 id="related-title" className="text-2xl font-black text-[#033F2D] mb-5">{en?'Related articles':'مقالات ذات صلة'}</h2>
    <div className="grid gap-4 sm:grid-cols-3">
      {related(posts,slug).map(post=>
        <Link key={post.slug} href={'/blog/'+post.slug} className="rounded-2xl p-5 bg-[#f2f7ed] text-[#033F2D] font-bold leading-8 hover:bg-[#e1f6be]">
          <span className="block text-sm mb-2 text-green-800">{post.category}</span>{post.title}
        </Link>)}
    </div>
  </section>;
}
