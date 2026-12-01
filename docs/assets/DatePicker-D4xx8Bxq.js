import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Mt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{label:`Workspace`})}function o(){return(0,i.jsx)(n,{label:`Project`,hint:`Use a short name`})}function s(){return(0,i.jsx)(n,{label:`Project`,error:`A project name is required`})}function c(){let[e,t]=(0,r.useState)(`2026-05-12`);return(0,i.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value),value:e})}function l(){return(0,i.jsx)(n,{label:`Project`,defaultValue:`2026-05-12`})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){return(0,i.jsx)(n,{label:`Project`,min:`2026-01-01`})}function f(){return(0,i.jsx)(n,{label:`Project`,max:`2026-12-31`})}function p(){return(0,i.jsx)(n,{label:`Project`,disabled:!0})}var m=[{prop:`label`,Demo:a,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function LabelExample() {
  return <DatePicker label="Workspace" />;
}`},{prop:`hint`,Demo:o,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function HintExample() {
  return <DatePicker label="Project" hint="Use a short name" />;
}`},{prop:`error`,Demo:s,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function ErrorExample() {
  return <DatePicker label="Project" error="A project name is required" />;
}`},{prop:`value`,Demo:c,code:`import { useState } from 'react';
import { DatePicker } from 'atelier-ui/date-picker';

export default function ValueExample() {
  const [value, setValue] = useState('2026-05-12');
  return <DatePicker label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}`},{prop:`defaultValue`,Demo:l,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function DefaultValueExample() {
  return <DatePicker label="Project" defaultValue="2026-05-12" />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { DatePicker } from 'atelier-ui/date-picker';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <DatePicker label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`min`,Demo:d,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function MinExample() {
  return <DatePicker label="Project" min="2026-01-01" />;
}`},{prop:`max`,Demo:f,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function MaxExample() {
  return <DatePicker label="Project" max="2026-12-31" />;
}`},{prop:`disabled`,Demo:p,code:`import { DatePicker } from 'atelier-ui/date-picker';

export default function DisabledExample() {
  return <DatePicker label="Project" disabled />;
}`}];export{m as default};