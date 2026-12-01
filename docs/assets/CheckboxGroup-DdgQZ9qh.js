import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{n as r,t as i}from"./Checkbox-DoQbb7DP.js";var a=e(),o=t(),s=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function c(){return(0,o.jsx)(r,{options:[...s,{label:`Lyra`,value:`lyra`}]})}function l(){let[e,t]=(0,a.useState)([`orion`]);return(0,o.jsx)(r,{options:s,onChange:t,value:e})}function u(){return(0,o.jsx)(r,{options:s,defaultValue:[`orion`]})}function d(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{options:s,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(r,{options:s,disabled:e})]})}function p(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsx)(r,{options:s,className:`studio-accent`})]})}function m(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),t(new FormData(e.currentTarget).getAll(`projects`).join(`, `))},children:[(0,o.jsx)(r,{name:`projects`,options:s,defaultValue:[`aurora`]}),(0,o.jsx)(n,{type:`submit`,children:`Read selected projects`}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e})]})}var h=[{prop:`options`,Demo:c,code:`import { CheckboxGroup } from 'atelier-ui/checkbox';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <CheckboxGroup options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`value`,Demo:l,code:`import { useState } from 'react';
import { CheckboxGroup } from 'atelier-ui/checkbox';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState(['orion']);
  return <CheckboxGroup options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:u,code:`import { CheckboxGroup } from 'atelier-ui/checkbox';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <CheckboxGroup options={options} defaultValue={['orion']} />;
}`},{prop:`onChange`,Demo:d,code:`import { useState } from 'react';
import { CheckboxGroup } from 'atelier-ui/checkbox';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <CheckboxGroup options={options} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`disabled`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { CheckboxGroup } from 'atelier-ui/checkbox';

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
      <CheckboxGroup options={options} disabled={enabled} />
    </>
  );
}`},{prop:`className`,Demo:p,code:`import { CheckboxGroup } from 'atelier-ui/checkbox';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <CheckboxGroup options={options} className="studio-accent" />
    </>
  );
}`},{prop:`name`,Demo:m,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { CheckboxGroup } from 'atelier-ui/checkbox';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function NameExample() {
  const [submitted, setSubmitted] = useState('');
  return <form onSubmit={event => {
    event.preventDefault();
    setSubmitted(new FormData(event.currentTarget).getAll('projects').join(', '));
  }}>
    <CheckboxGroup name="projects" options={options} defaultValue={['aurora']} />
    <Button type="submit">Read selected projects</Button>
    <output aria-live="polite">{submitted}</output>
  </form>;
}`}];export{h as default};