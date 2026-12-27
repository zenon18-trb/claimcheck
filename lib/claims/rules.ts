import {sentenceSpans} from './sentences.ts';
export type ClaimSpan={text:string;start:number;end:number};
const factualSignal=/(\d|\b\d{4}\b|\b(?:increased|decreased|grew|fell|caused|led to|higher|lower|more than|less than|compared with|rose|declined|doubled|tripled|operated|covered|supports|supported|offered|will|should|could|may|might|forecast|predict)\b)/i;
export function extractClaims(text:string,max=100):ClaimSpan[]{return sentenceSpans(text).filter(s=>factualSignal.test(s.text)).slice(0,max);}
