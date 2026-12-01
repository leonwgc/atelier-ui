import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{sn as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{label:`Project`,size:e[t]})]})}function o(){return(0,i.jsx)(n,{label:`Workspace`})}function s(){return(0,i.jsx)(n,{label:`Project`,hint:`Use a short name`})}function c(){return(0,i.jsx)(n,{label:`Project`,error:`A project name is required`})}function l(){return(0,i.jsx)(n,{label:`Project`,prefix:`@`})}function u(){return(0,i.jsx)(n,{label:`Project`,suffix:`USD`})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`clearable`]}),(0,i.jsx)(n,{label:`Project`,defaultValue:`Aurora`,clearable:e})]})}function f(){let[e,t]=(0,r.useState)(`Aurora`);return(0,i.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value),value:e})}function p(){return(0,i.jsx)(n,{label:`Project`,defaultValue:`Aurora`})}function m(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function h(){return(0,i.jsx)(n,{label:`Project`,placeholder:`Aurora Studio`})}function g(){return(0,i.jsx)(n,{label:`Project`,disabled:!0})}function _(){return(0,i.jsx)(n,{label:`Project`,readOnly:!0})}function v(){return(0,i.jsx)(n,{label:`Project`,maxLength:8})}function y(){return(0,i.jsx)(n,{label:`Project`,type:`password`})}var b=[{prop:`size`,Demo:a,code:`import { useState } from 'react';
import { Input } from 'atelier-ui/input';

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
      <Input label="Project" size={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:o,code:`import { Input } from 'atelier-ui/input';

export default function LabelExample() {
  return <Input label="Workspace" />;
}`},{prop:`hint`,Demo:s,code:`import { Input } from 'atelier-ui/input';

export default function HintExample() {
  return <Input label="Project" hint="Use a short name" />;
}`},{prop:`error`,Demo:c,code:`import { Input } from 'atelier-ui/input';

export default function ErrorExample() {
  return <Input label="Project" error="A project name is required" />;
}`},{prop:`prefix`,Demo:l,code:`import { Input } from 'atelier-ui/input';

export default function PrefixExample() {
  return <Input label="Project" prefix="@" />;
}`},{prop:`suffix`,Demo:u,code:`import { Input } from 'atelier-ui/input';

export default function SuffixExample() {
  return <Input label="Project" suffix="USD" />;
}`},{prop:`clearable`,Demo:d,code:`import { useState } from 'react';
import { Input } from 'atelier-ui/input';

export default function ClearableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        clearable
      </label>
      <Input label="Project" defaultValue="Aurora" clearable={enabled} />
    </>
  );
}`},{prop:`value`,Demo:f,code:`import { useState } from 'react';
import { Input } from 'atelier-ui/input';

export default function ValueExample() {
  const [value, setValue] = useState('Aurora');
  return <Input label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}`},{prop:`defaultValue`,Demo:p,code:`import { Input } from 'atelier-ui/input';

export default function DefaultValueExample() {
  return <Input label="Project" defaultValue="Aurora" />;
}`},{prop:`onChange`,Demo:m,code:`import { useState } from 'react';
import { Input } from 'atelier-ui/input';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Input label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placeholder`,Demo:h,code:`import { Input } from 'atelier-ui/input';

export default function PlaceholderExample() {
  return <Input label="Project" placeholder="Aurora Studio" />;
}`},{prop:`disabled`,Demo:g,code:`import { Input } from 'atelier-ui/input';

export default function DisabledExample() {
  return <Input label="Project" disabled />;
}`},{prop:`readOnly`,Demo:_,code:`import { Input } from 'atelier-ui/input';

export default function ReadOnlyExample() {
  return <Input label="Project" readOnly />;
}`},{prop:`maxLength`,Demo:v,code:`import { Input } from 'atelier-ui/input';

export default function MaxLengthExample() {
  return <Input label="Project" maxLength={8} />;
}`},{prop:`type`,Demo:y,code:`import { Input } from 'atelier-ui/input';

export default function TypeExample() {
  return <Input label="Project" type="password" />;
}`}];export{b as default};