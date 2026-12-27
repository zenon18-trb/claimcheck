import {NextResponse} from 'next/server';export function GET(){return NextResponse.json({llm:!!process.env.LLM_API_KEY&&!!process.env.LLM_MODEL});}
