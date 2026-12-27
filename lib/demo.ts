import type {Source} from './schemas/index.ts';
export const demoDoc=`AsterPay's active merchants reached 48,000 in 2024, up from 40,000 in 2023.

The fictional service processed 12 million transfers during the year.

Its average settlement time was 2.4 days in 2024.

The merchant count fell 18% in 2024.

The service operated in 3 regions by December 2024.

The pilot covered 900 shops in Q2 2024.

AsterPay will become the leading payment network next year.

The service supports QR payments at checkout.`;
export const demoSources:Source[]=[
 {id:'fictional-1',name:'AsterPay operating note',fictional:true,text:'AsterPay recorded 48,000 active merchants in 2024, compared with 40,000 in 2023. The note describes an increase in merchant participation. Active merchant count increased by 20% in 2024.\n\nAsterPay processed 12 million transfers during 2024.\n\nAverage settlement time was 2.4 days in 2024.'},
 {id:'fictional-2',name:'AsterPay pilot summary',fictional:true,text:'The pilot included 900 shops in Q2 2024. AsterPay accepted QR payments at checkout.\n\nAt year-end 2024, the fictional service operated in 4 regions.'},
 {id:'fictional-3',name:'AsterPay planning memo',fictional:true,text:'The team hopes AsterPay will become the leading payment network next year. This is an aspiration, not an observed outcome.\n\nA draft chart has no accessible underlying values.'}
];
