import type { Passage, Source } from '../schemas/index.ts';
export function splitPassages(source:Source, page=1):Passage[] {
 const pages=source.pages?.length?source.pages:[source.text];return pages.flatMap((content,index)=>content.replace(/\r/g,'').split(/\n\s*\n|(?<=[.!?])\s+(?=[A-Z0-9])/).map(s=>s.trim()).filter(Boolean).map((text,i)=>({id:`${source.id}-p${page+index}-${i+1}`,sourceId:source.id,sourceName:source.name,page:page+index,text,link:source.link,fictional:source.fictional})));
}
