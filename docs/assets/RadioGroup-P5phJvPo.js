import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{Lt as r}from"./index-Xcosv4wj.js";var i=e(),a=t(),o=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function s(){return(0,a.jsx)(r,{options:[...o,{label:`Lyra`,value:`lyra`}]})}function c(){let[e,t]=(0,i.useState)(`orion`);return(0,a.jsx)(r,{options:o,onChange:t,value:e})}function l(){return(0,a.jsx)(r,{options:o,defaultValue:`orion`})}function u(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{options:o,onChange:e=>t(e??``)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){return(0,a.jsx)(r,{options:o,name:`studio`})}function f(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,a.jsx)(r,{options:o,disabled:e})]})}function p(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,a.jsx)(r,{options:o,className:`studio-accent`})]})}var m=[{prop:`options`,Demo:s,code:`import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <RadioGroup options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`value`,Demo:c,code:`import { useState } from 'react';
import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('orion');
  return <RadioGroup options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:l,code:`import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <RadioGroup options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`name`,Demo:d,code:`import { RadioGroup } from 'atelier-ui/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function NameExample() {
  return <RadioGroup options={options} name="studio" />;
}`},{prop:`disabled`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <RadioGroup options={options} disabled={enabled} />
    </>
  );
}`},{prop:`className`,Demo:p,code:`import { RadioGroup } from 'atelier-ui/radio';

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
}`}];export{m as default};