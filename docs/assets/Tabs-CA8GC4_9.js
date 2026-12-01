import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{wt as r}from"./index-Ccf7y596.js";var i=e(),a=t(),o=[{key:`overview`,label:`Overview`,children:`Aurora Studio`},{key:`members`,label:`Members`,children:`Luna · Alex`}];function s(){return(0,a.jsx)(r,{items:[...o,{key:`archive`,label:`Archive`,children:`Archived projects`,disabled:!0}]})}function c(){let[e,t]=(0,i.useState)(`members`);return(0,a.jsx)(r,{items:o,onChange:t,activeKey:e})}function l(){return(0,a.jsx)(r,{items:o,defaultActiveKey:`members`})}function u(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{items:o,onChange:e=>t(e??``)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let e=[`vertical`,`horizontal`],[t,s]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{label:`orientation`,className:`prop-demo__choice`,size:`sm`,options:e.map((e,t)=>({value:String(t),label:e})),value:String(t),onChange:e=>s(Number(e))}),(0,a.jsx)(r,{orientation:e[t],items:o})]})}var f=[{prop:`items`,Demo:s,code:`import { Tabs } from 'atelier-ui/tabs';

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
}`},{prop:`activeKey`,Demo:c,code:`import { useState } from 'react';
import { Tabs } from 'atelier-ui/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export default function ActiveKeyExample() {
  const [value, setValue] = useState('members');
  return <Tabs items={items} onChange={setValue} activeKey={value} />;
}`},{prop:`defaultActiveKey`,Demo:l,code:`import { Tabs } from 'atelier-ui/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export default function DefaultActiveKeyExample() {
  return <Tabs items={items} defaultActiveKey="members" />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`orientation`,Demo:d,code:`import { Select } from 'atelier-ui/select';
import { useState } from 'react';
import { Tabs } from 'atelier-ui/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export default function OrientationExample() {
  const choices = ["vertical", "horizontal"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="orientation" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <Tabs orientation={choices[index]} items={items} />
  </>;
}`}];export{f as default};