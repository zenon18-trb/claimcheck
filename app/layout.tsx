import './globals.css';import type {Metadata} from 'next';import type {ReactNode} from 'react';
export const metadata:Metadata={title:'Claimcheck — evidence for every verdict',description:'Check research claims against sources you provide. Local first, evidence led.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
