import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{Nt as n,nn as r}from"./index-DklxuPHj.js";var i=e(),a=t(),o=[{key:`overview`,title:`Overview`,children:`Aurora Studio`},{key:`members`,title:`Members`,children:`Luna · Alex`}];function s(){return(0,a.jsx)(n,{items:[...o,{key:`archive`,title:`Archive`,children:`Archived projects`,disabled:!0}]})}function c(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`accordion`}),(0,a.jsx)(n,{items:o,accordion:e})]})}function l(){let[e,t]=(0,i.useState)(`members`);return(0,a.jsx)(n,{items:o,onChange:t,activeKey:e})}function u(){return(0,a.jsx)(n,{items:o,defaultActiveKey:`members`})}function d(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{items:o,onChange:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var f=[{prop:`items`,Demo:s,code:`import { Collapse } from 'atelier-ui/collapse';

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
}`},{prop:`accordion`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function AccordionExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        accordion
      </Checkbox>
      <Collapse items={items} accordion={enabled} />
    </>
  );
}`},{prop:`activeKey`,Demo:l,code:`import { useState } from 'react';
import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function ActiveKeyExample() {
  const [value, setValue] = useState<string | string[]>('members');
  return <Collapse items={items} onChange={setValue} activeKey={value} />;
}`},{prop:`defaultActiveKey`,Demo:u,code:`import { Collapse } from 'atelier-ui/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export default function DefaultActiveKeyExample() {
  return <Collapse items={items} defaultActiveKey="members" />;
}`},{prop:`onChange`,Demo:d,code:`import { useState } from 'react';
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
}`}];export{f as default};