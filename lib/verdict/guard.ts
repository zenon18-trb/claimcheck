import type {Claim,Passage} from '../schemas/index.ts';
export function guard(j:Pick<Claim,'verdict'|'reason'|'confidence'|'evidence'>,passages:Passage[]):typeof j {
 if(j.verdict!=='Supported'&&j.verdict!=='Contradicted')return j;
 const e=j.evidence;if(!e||!e.quote||e.quote.split(/\s+/).length>25)return {...j,verdict:'Unclear',reason:'No short, verifiable source quote is available.',confidence:'Low',evidence:undefined};
 const p=passages.find(x=>x.sourceName===e.sourceName&&x.page===e.page&&x.text.includes(e.quote));if(!p)return {...j,verdict:'Unclear',reason:'The proposed quote could not be verified in the supplied passage.',confidence:'Low',evidence:undefined};return j;
}
