import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Nt as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{key:`overview`,title:`Overview`,children:`Aurora Studio`},{key:`members`,title:`Members`,children:`Luna · Alex`}];function o(){return(0,i.jsx)(n,{items:[...a,{key:`archive`,title:`Archive`,children:`Archived projects`,disabled:!0}]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`accordion`]}),(0,i.jsx)(n,{items:a,accordion:e})]})}function c(){let[e,t]=(0,r.useState)(`members`);return(0,i.jsx)(n,{items:a,onChange:t,activeKey:e})}function l(){return(0,i.jsx)(n,{items:a,defaultActiveKey:`members`})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var d=[{prop:`items`,Demo:o,code:`import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function ItemsExample() {
  return (
    <Collapse
      items={[...items, { key: 'archive', title: 'Archive', children: 'Archived projects', disabled: true }]}
    />
  );
}`},{prop:`accordion`,Demo:s,code:`import { useState } from 'react';
import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function AccordionExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        accordion
      </label>
      <Collapse items={items} accordion={enabled} />
    </>
  );
}`},{prop:`activeKey`,Demo:c,code:`import { useState } from 'react';
import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function ActiveKeyExample() {
  const [value, setValue] = useState<string | string[]>('members');
  return <Collapse items={items} onChange={setValue} activeKey={value} />;
}`},{prop:`defaultActiveKey`,Demo:l,code:`import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function DefaultActiveKeyExample() {
  return <Collapse items={items} defaultActiveKey="members" />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Collapse items={items} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{d as default};