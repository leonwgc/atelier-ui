import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{vt as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{label:`Workspace`})}function s(){return(0,a.jsx)(r,{label:`Project`,hint:`Use a short name`})}function c(){return(0,a.jsx)(r,{label:`Project`,error:`A project name is required`})}function l(){let[e,t]=(0,i.useState)(`2026-05-12`);return(0,a.jsx)(r,{label:`Project`,onChange:e=>t(e.target.value),value:e})}function u(){return(0,a.jsx)(r,{label:`Project`,defaultValue:`2026-05-12`})}function d(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{label:`Project`,onChange:e=>t(e.target.value)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){return(0,a.jsx)(r,{label:`Project`,min:`2026-01-01`})}function p(){return(0,a.jsx)(r,{label:`Project`,max:`2026-12-31`})}function m(){return(0,a.jsx)(r,{label:`Project`,disabled:!0})}function h(){let e=[`month`,`date`,`week`,`datetime-local`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{label:`picker`,className:`prop-demo__choice`,size:`sm`,options:e.map((e,t)=>({value:String(t),label:e})),value:String(t),onChange:e=>o(Number(e))}),(0,a.jsx)(r,{label:`Release date`,picker:e[t]},e[t])]})}var g=[{prop:`label`,Demo:o,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function LabelExample() {
  return <DatePicker label="Workspace" />;
}`},{prop:`hint`,Demo:s,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function HintExample() {
  return <DatePicker label="Project" hint="Use a short name" />;
}`},{prop:`error`,Demo:c,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function ErrorExample() {
  return <DatePicker label="Project" error="A project name is required" />;
}`},{prop:`value`,Demo:l,code:`import { useState } from 'react';
import { DatePicker } from 'atelier-ui/date-picker';

export default function ValueExample() {
  const [value, setValue] = useState('2026-05-12');
  return <DatePicker label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}`},{prop:`defaultValue`,Demo:u,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function DefaultValueExample() {
  return <DatePicker label="Project" defaultValue="2026-05-12" />;
}`},{prop:`onChange`,Demo:d,code:`import { useState } from 'react';
import { DatePicker } from 'atelier-ui/date-picker';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <DatePicker label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`min`,Demo:f,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function MinExample() {
  return <DatePicker label="Project" min="2026-01-01" />;
}`},{prop:`max`,Demo:p,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function MaxExample() {
  return <DatePicker label="Project" max="2026-12-31" />;
}`},{prop:`disabled`,Demo:m,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function DisabledExample() {
  return <DatePicker label="Project" disabled />;
}`},{prop:`picker`,Demo:h,code:`import { Select } from 'atelier-ui/select';
import { useState } from 'react';
import { DatePicker } from 'atelier-ui/date-picker';

export default function PickerExample() {
  const choices = ["month", "date", "week", "datetime-local"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="picker" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <DatePicker key={choices[index]} label="Release date" picker={choices[index]} />
  </>;
}`}];export{g as default};