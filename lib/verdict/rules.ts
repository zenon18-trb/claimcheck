import type {Claim,Passage} from '../schemas/index.ts';import {compareNumbers} from '../compare/numbers.ts';import {compareDates} from '../compare/dates.ts';
const opinion=/\b(should|could|may|might|will|would|likely|forecast|expect|believe|hope|predict|best|worst)\b/i;
export function judge(text:string, passages:Passage[]):Pick<Claim,'verdict'|'reason'|'confidence'|'evidence'>{
 if(opinion.test(text))return {verdict:'Not checkable',reason:'This is an opinion or forecast that supplied sources cannot establish as a fact.',confidence:'High'};
 const p=passages[0];if(!p)return {verdict:'Unclear',reason:'No relevant passage was found in the supplied sources.',confidence:'Low'};
 const n=compareNumbers(text,p.text),d=compareDates(text,p.text);const words=text.toLowerCase().match(/[a-z]{4,}/g)||[];const overlap=words.filter(w=>p.text.toLowerCase().includes(w)).length;const quote=p.text.split(/\s+/).slice(0,25).join(' ');
 const evidence={quote,sourceName:p.sourceName,page:p.page,link:p.link,fictional:p.fictional};
 if((n==='mismatch'||d==='mismatch')&&overlap>=2)return {verdict:'Contradicted',reason:'The closest supplied passage gives a different number or date for this claim.',confidence:'Medium',evidence};
 if((n==='match'||d==='match')&&overlap>=2)return {verdict:'Supported',reason:'The supplied passage contains a matching number or date and related wording.',confidence:'Medium',evidence};
 return {verdict:'Unclear',reason:'The closest passage does not provide enough matching detail to verify this claim.',confidence:'Low',evidence};
}
