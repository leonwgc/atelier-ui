import{t as e}from"./jsx-runtime-By92Zj0g.js";import{Pt as t}from"./index-SovvIJ42.js";var n=e(),r=[{key:`draft`,content:`Draft`,label:`09:00`},{key:`review`,content:`Review`,label:`10:30`}];function i(){return(0,n.jsx)(t,{items:r.slice(0,2).reverse()})}function a(){return(0,n.jsx)(t,{items:r,pending:`Review`})}var o=[{prop:`items`,Demo:i,code:`import { Timeline } from 'atelier-ui/timeline';

const items = [
  { key: 'draft', content: 'Draft', label: '09:00' },
  { key: 'review', content: 'Review', label: '10:30' },
];

export default function ItemsExample() {
  return <Timeline items={items.slice(0, 2).reverse()} />;
}`},{prop:`pending`,Demo:a,code:`import { Timeline } from 'atelier-ui/timeline';

const items = [
  { key: 'draft', content: 'Draft', label: '09:00' },
  { key: 'review', content: 'Review', label: '10:30' },
];

export default function PendingExample() {
  return <Timeline items={items} pending="Review" />;
}`}];export{o as default};