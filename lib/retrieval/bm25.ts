import type {Passage} from '../schemas/index.ts';
const terms=(s:string):string[]=>s.toLowerCase().match(/[a-z0-9]+(?:\.[0-9]+)?/g)??[];
export function retrieve(query:string,passages:Passage[],limit=5):Passage[]{
 const q=terms(query);const docs=passages.map(p=>terms(p.text));const avg=docs.reduce((n,d)=>n+d.length,0)/(docs.length||1);const df=new Map<string,number>();for(const t of new Set<string>(q))df.set(t,docs.filter(d=>d.includes(t)).length);
 return passages.map((p,i)=>{let score=0;for(const t of q){const f=docs[i].filter(x=>x===t).length;if(!f)continue;const frequency=df.get(t)||0;const idf=Math.log(1+(docs.length-frequency+.5)/(frequency+.5));score+=idf*(f*2.2)/(f+1.2*(.25+.75*docs[i].length/avg));}return {...p,score};}).filter(p=>(p.score||0)>0).sort((a,b)=>(b.score||0)-(a.score||0)).slice(0,limit);
}
