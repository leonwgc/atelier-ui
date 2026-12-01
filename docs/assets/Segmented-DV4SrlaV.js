import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{t as i}from"./Segmented-DU5SCM38.js";var a=e(),o=t(),s=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function c(){return(0,o.jsx)(i,{options:[...s,{label:`Lyra`,value:`lyra`}]})}function l(){let[e,t]=(0,a.useState)(`orion`);return(0,o.jsx)(i,{options:s,onChange:t,value:e})}function u(){return(0,o.jsx)(i,{options:s,defaultValue:`orion`})}function d(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{options:s,onChange:e=>t(e??``)}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let e=[`lg`,`sm`,`md`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{options:s,size:e[t]})]})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`block`}),(0,o.jsx)(i,{options:s,block:e})]})}function m(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(i,{options:s,disabled:e})]})}function h(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`vertical`}),(0,o.jsx)(i,{options:s,vertical:e})]})}function g(){let e=[`round`,`default`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`shape`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{options:s,shape:e[t]})]})}function _(){return(0,o.jsx)(i,{options:s,label:`Workspace`})}var v=[{prop:`options`,Demo:c,code:`import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <Segmented options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`value`,Demo:l,code:`import { useState } from 'react';
import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('orion');
  return <Segmented options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:u,code:`import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <Segmented options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:d,code:`import { useState } from 'react';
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
}`},{prop:`size`,Demo:f,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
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
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Segmented options={options} size={choices[choice]} />
    </>
  );
}`},{prop:`block`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        block
      </Checkbox>
      <Segmented options={options} block={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Segmented options={options} disabled={enabled} />
    </>
  );
}`},{prop:`vertical`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        vertical
      </Checkbox>
      <Segmented options={options} vertical={enabled} />
    </>
  );
}`},{prop:`shape`,Demo:g,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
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
      <Select
        className="prop-demo__choice"
        label="shape"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Segmented options={options} shape={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:_,code:`import { Segmented } from 'atelier-ui/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <Segmented options={options} label="Workspace" />;
}`}];export{v as default};