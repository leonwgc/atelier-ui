import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{tn as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function o(){return(0,i.jsx)(n,{options:[...a,{label:`Lyra`,value:`lyra`}]})}function s(){let[e,t]=(0,r.useState)(`orion`);return(0,i.jsx)(n,{options:a,onChange:t,value:e})}function c(){return(0,i.jsx)(n,{options:a,defaultValue:`orion`})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){return(0,i.jsx)(n,{options:a,name:`studio`})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{options:a,disabled:e})]})}function f(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{options:a,className:`studio-accent`})]})}var p=[{prop:`options`,Demo:o,code:`import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <RadioGroup options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('orion');
  return <RadioGroup options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <RadioGroup options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <RadioGroup options={options} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`name`,Demo:u,code:`import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function NameExample() {
  return <RadioGroup options={options} name="studio" />;
}`},{prop:`disabled`,Demo:d,code:`import { useState } from 'react';
import { RadioGroup } from 'atelier-ui/radio';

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
      <RadioGroup options={options} disabled={enabled} />
    </>
  );
}`},{prop:`className`,Demo:f,code:`import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <RadioGroup options={options} className="studio-accent" />
    </>
  );
}`}];export{p as default};