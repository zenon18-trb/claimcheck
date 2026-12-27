export function dates(text:string):string[]{return [...text.matchAll(/\b(?:19|20)\d{2}\b|\b(?:Q[1-4]\s*)?(?:FY\s*)?(?:19|20)\d{2}\b/gi)].map(m=>m[0].toLowerCase().replace(/\s+/g,''));}
export function compareDates(claim:string,passage:string):'match'|'mismatch'|'none'{const a=dates(claim),b=dates(passage);if(!a.length||!b.length)return 'none';return a.some(x=>b.includes(x))?'match':'mismatch';}
