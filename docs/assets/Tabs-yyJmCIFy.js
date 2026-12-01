import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Rt as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{key:`overview`,label:`Overview`,children:`Aurora Studio`},{key:`members`,label:`Members`,children:`Luna · Alex`}];function o(){return(0,i.jsx)(n,{items:[...a,{key:`archive`,label:`Archive`,children:`Archived projects`,disabled:!0}]})}function s(){let[e,t]=(0,r.useState)(`members`);return(0,i.jsx)(n,{items:a,onChange:t,activeKey:e})}function c(){return(0,i.jsx)(n,{items:a,defaultActiveKey:`members`})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var u=[{prop:`items`,Demo:o,code:`import { Tabs } from 'atelier-ui/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export default function ItemsExample() {
  return (
    <Tabs
      items={[...items, { key: 'archive', label: 'Archive', children: 'Archived projects', disabled: true }]}
    />
  );
}`},{prop:`activeKey`,Demo:s,code:`import { useState } from 'react';
import { Tabs } from 'atelier-ui/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export default function ActiveKeyExample() {
  const [value, setValue] = useState('members');
  return <Tabs items={items} onChange={setValue} activeKey={value} />;
}`},{prop:`defaultActiveKey`,Demo:c,code:`import { Tabs } from 'atelier-ui/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export default function DefaultActiveKeyExample() {
  return <Tabs items={items} defaultActiveKey="members" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { Tabs } from 'atelier-ui/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tabs items={items} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{u as default};