import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{A as i}from"./index-Ccf7y596.js";var a=e(),o=t(),s=[{key:`studio`,label:`Studio`,children:[{key:`aurora`,label:`Aurora`}]},{key:`orion`,label:`Orion`}];function c(){return(0,o.jsx)(i,{items:[...s,{key:`closed`,label:`Archive`,disabled:!0}]})}function l(){let e=[`horizontal`,`vertical`,`inline`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`mode`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{items:s,mode:e[t]})]})}function u(){let[e,t]=(0,a.useState)(`orion`);return(0,o.jsx)(i,{items:s,onSelect:t,selectedKey:e})}function d(){return(0,o.jsx)(i,{items:s,defaultSelectedKey:`orion`})}function f(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{items:s,onSelect:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){let[e,t]=(0,a.useState)([`studio`]);return(0,o.jsx)(i,{items:s,onOpenChange:t,openKeys:e})}function m(){return(0,o.jsx)(i,{items:s,defaultOpenKeys:[`studio`]})}function h(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{items:s,onOpenChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function g(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`collapsed`}),(0,o.jsx)(i,{items:s,collapsed:e})]})}function _(){let e=[`dark`,`light`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`theme`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{items:s,theme:e[t]})]})}function v(){return(0,o.jsx)(i,{items:s,defaultOpenKeys:[`studio`],inlineIndent:48})}function y(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`selectable`}),(0,o.jsx)(i,{items:s,selectable:e})]})}function b(){return(0,o.jsx)(i,{items:s,label:`Workspace`})}var x=[{prop:`items`,Demo:c,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function ItemsExample() {
  return <Menu items={[...items, { key: 'closed', label: 'Archive', disabled: true }]} />;
}`},{prop:`mode`,Demo:l,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function ModeExample() {
  const choices = ['horizontal', 'vertical', 'inline'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="mode"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Menu items={items} mode={choices[choice]} />
    </>
  );
}`},{prop:`selectedKey`,Demo:u,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function SelectedKeyExample() {
  const [value, setValue] = useState('orion');
  return <Menu items={items} onSelect={setValue} selectedKey={value} />;
}`},{prop:`defaultSelectedKey`,Demo:d,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function DefaultSelectedKeyExample() {
  return <Menu items={items} defaultSelectedKey="orion" />;
}`},{prop:`onSelect`,Demo:f,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Menu items={items} onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`openKeys`,Demo:p,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function OpenKeysExample() {
  const [value, setValue] = useState(['studio']);
  return <Menu items={items} onOpenChange={setValue} openKeys={value} />;
}`},{prop:`defaultOpenKeys`,Demo:m,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function DefaultOpenKeysExample() {
  return <Menu items={items} defaultOpenKeys={['studio']} />;
}`},{prop:`onOpenChange`,Demo:h,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Menu items={items} onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`collapsed`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function CollapsedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        collapsed
      </Checkbox>
      <Menu items={items} collapsed={enabled} />
    </>
  );
}`},{prop:`theme`,Demo:_,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function ThemeExample() {
  const choices = ['dark', 'light'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="theme"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Menu items={items} theme={choices[choice]} />
    </>
  );
}`},{prop:`inlineIndent`,Demo:v,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function InlineIndentExample() {
  return <Menu items={items} defaultOpenKeys={['studio']} inlineIndent={48} />;
}`},{prop:`selectable`,Demo:y,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function SelectableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        selectable
      </Checkbox>
      <Menu items={items} selectable={enabled} />
    </>
  );
}`},{prop:`label`,Demo:b,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function LabelExample() {
  return <Menu items={items} label="Workspace" />;
}`}];export{x as default};