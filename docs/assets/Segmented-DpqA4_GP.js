import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{$ as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function o(){return(0,i.jsx)(n,{options:[...a,{label:`Lyra`,value:`lyra`}]})}function s(){let[e,t]=(0,r.useState)(`orion`);return(0,i.jsx)(n,{options:a,onChange:t,value:e})}function c(){return(0,i.jsx)(n,{options:a,defaultValue:`orion`})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let e=[`lg`,`sm`,`md`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,size:e[t]})]})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`block`]}),(0,i.jsx)(n,{options:a,block:e})]})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{options:a,disabled:e})]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`vertical`]}),(0,i.jsx)(n,{options:a,vertical:e})]})}function m(){let e=[`round`,`default`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`shape`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,shape:e[t]})]})}function h(){return(0,i.jsx)(n,{options:a,label:`Workspace`})}var g=[{prop:`options`,Demo:o,code:`import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <Segmented options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('orion');
  return <Segmented options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <Segmented options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Segmented options={options} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`size`,Demo:u,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Segmented options={options} size={choices[choice]} />
    </>
  );
}`},{prop:`block`,Demo:d,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function BlockExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        block
      </label>
      <Segmented options={options} block={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:f,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Segmented options={options} disabled={enabled} />
    </>
  );
}`},{prop:`vertical`,Demo:p,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        vertical
      </label>
      <Segmented options={options} vertical={enabled} />
    </>
  );
}`},{prop:`shape`,Demo:m,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ShapeExample() {
  const choices = ['round', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        shape{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Segmented options={options} shape={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:h,code:`import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <Segmented options={options} label="Workspace" />;
}`}];export{g as default};