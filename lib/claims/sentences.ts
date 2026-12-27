export function sentenceSpans(text:string):Array<{text:string;start:number;end:number}>{
 const out:Array<{text:string;start:number;end:number}>=[];const boundary=/[!?]+(?=\s|$)|\.(?=\s|$)|\n+/g;let cursor=0;let m:RegExpExecArray|null;
 const push=(from:number,to:number)=>{const raw=text.slice(from,to);const leading=raw.length-raw.trimStart().length;const value=raw.trim();if(value)out.push({text:value,start:from+leading,end:from+leading+value.length});};
 while((m=boundary.exec(text))){push(cursor,m.index+m[0].length);cursor=m.index+m[0].length;}if(cursor<text.length)push(cursor,text.length);return out;
}
