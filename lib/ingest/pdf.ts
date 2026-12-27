import { extractText } from 'unpdf';
export async function pdfPages(buffer:Buffer):Promise<string[]>{
 if(buffer.subarray(0,5).toString()!=='%PDF-')throw new Error('The file is not a valid PDF.');
 const result=await extractText(new Uint8Array(buffer),{mergePages:false});
 const pages=Array.isArray(result.text)?result.text:[result.text];if(!pages.some(x=>x.trim()))throw new Error('This PDF has no extractable text. Scanned PDFs are not supported.');return pages;
}
