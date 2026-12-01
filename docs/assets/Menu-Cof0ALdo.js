import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{M as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{key:`studio`,label:`Studio`,children:[{key:`aurora`,label:`Aurora`}]},{key:`orion`,label:`Orion`}];function o(){return(0,i.jsx)(n,{items:[...a,{key:`closed`,label:`Archive`,disabled:!0}]})}function s(){let e=[`horizontal`,`vertical`,`inline`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`mode`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{items:a,mode:e[t]})]})}function c(){let[e,t]=(0,r.useState)(`orion`);return(0,i.jsx)(n,{items:a,onSelect:t,selectedKey:e})}function l(){return(0,i.jsx)(n,{items:a,defaultSelectedKey:`orion`})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onSelect:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,r.useState)([`studio`]);return(0,i.jsx)(n,{items:a,onOpenChange:t,openKeys:e})}function f(){return(0,i.jsx)(n,{items:a,defaultOpenKeys:[`studio`]})}function p(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onOpenChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`collapsed`]}),(0,i.jsx)(n,{items:a,collapsed:e})]})}function h(){let e=[`dark`,`light`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`theme`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{items:a,theme:e[t]})]})}function g(){return(0,i.jsx)(n,{items:a,defaultOpenKeys:[`studio`],inlineIndent:48})}function _(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`selectable`]}),(0,i.jsx)(n,{items:a,selectable:e})]})}function v(){return(0,i.jsx)(n,{items:a,label:`Workspace`})}var y=[{prop:`items`,Demo:o,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function ItemsExample() {
  return <Menu items={[...items, { key: 'closed', label: 'Archive', disabled: true }]} />;
}`},{prop:`mode`,Demo:s,code:`import { useState } from 'react';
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
      <label>
        mode{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Menu items={items} mode={choices[choice]} />
    </>
  );
}`},{prop:`selectedKey`,Demo:c,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function SelectedKeyExample() {
  const [value, setValue] = useState('orion');
  return <Menu items={items} onSelect={setValue} selectedKey={value} />;
}`},{prop:`defaultSelectedKey`,Demo:l,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function DefaultSelectedKeyExample() {
  return <Menu items={items} defaultSelectedKey="orion" />;
}`},{prop:`onSelect`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`openKeys`,Demo:d,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function OpenKeysExample() {
  const [value, setValue] = useState(['studio']);
  return <Menu items={items} onOpenChange={setValue} openKeys={value} />;
}`},{prop:`defaultOpenKeys`,Demo:f,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function DefaultOpenKeysExample() {
  return <Menu items={items} defaultOpenKeys={['studio']} />;
}`},{prop:`onOpenChange`,Demo:p,code:`import { useState } from 'react';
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
}`},{prop:`collapsed`,Demo:m,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function CollapsedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        collapsed
      </label>
      <Menu items={items} collapsed={enabled} />
    </>
  );
}`},{prop:`theme`,Demo:h,code:`import { useState } from 'react';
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
      <label>
        theme{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Menu items={items} theme={choices[choice]} />
    </>
  );
}`},{prop:`inlineIndent`,Demo:g,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function InlineIndentExample() {
  return <Menu items={items} defaultOpenKeys={['studio']} inlineIndent={48} />;
}`},{prop:`selectable`,Demo:_,code:`import { useState } from 'react';
import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function SelectableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        selectable
      </label>
      <Menu items={items} selectable={enabled} />
    </>
  );
}`},{prop:`label`,Demo:v,code:`import { Menu } from 'atelier-ui/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export default function LabelExample() {
  return <Menu items={items} label="Workspace" />;
}`}];export{y as default};