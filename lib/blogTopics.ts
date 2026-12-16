import type { BlogPost } from './siteData';

export const topics = [
  ['بق الفراش','Bed bugs','bed-bug-control','bed-bugs-early-signs-summer'],
  ['الصراصير','Cockroaches','kitchen-cockroach-prevention','kitchen-cockroaches-elimination-guide'],
  ['الأبراص','Geckos','gecko-prevention'],
  ['النمل','Ants','ants-in-house'],
  ['النمل الأبيض','Termites','termite-warning-signs','termite-early-warning-signs-egypt'],
  ['الناموس','Mosquitoes','mosquito-control'],
  ['القوارض','Rodents','rodent-control-home'],
  ['الحدائق والفيلات','Gardens','villa-garden-pest-control'],
  ['اختيار شركة','Choosing a provider','cairo-giza-pest-company','choose-pest-control-company'],
];

const suggestions: Record<string,string[]> = {
  'bed-bug-control':['mosquito-control','choose-pest-control-company'],
  'kitchen-cockroach-prevention':['ants-in-house','rodent-control-home'],
  'gecko-prevention':['villa-garden-pest-control','mosquito-control','ants-in-house'],
  'ants-in-house':['termite-warning-signs','kitchen-cockroach-prevention','villa-garden-pest-control'],
  'termite-warning-signs':['ants-in-house','villa-garden-pest-control'],
  'mosquito-control':['villa-garden-pest-control','bed-bug-control','gecko-prevention'],
  'rodent-control-home':['kitchen-cockroach-prevention','villa-garden-pest-control','choose-pest-control-company'],
  'villa-garden-pest-control':['gecko-prevention','mosquito-control','ants-in-house'],
  'cairo-giza-pest-company':['villa-garden-pest-control','bed-bug-control'],
};
export function related(posts:BlogPost[],slug:string) {
  const group = topics.find(t=>t.includes(slug))?.slice(2) ?? [];
  const ids = [...group,...(suggestions[group[0] ?? slug] ?? []),...posts.map(p=>p.slug)];
  return [...new Set(ids)].filter(id=>id!==slug)
    .map(id=>posts.find(p=>p.slug===id)).filter((p):p is BlogPost=>!!p).slice(0,3);
}
