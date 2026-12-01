import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Input-e_5LVrFh.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";var a=e(),o=t();function s(){let e=[`lg`,`sm`,`md`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(n,{label:`Project`,size:e[t]})]})}function c(){return(0,o.jsx)(n,{label:`Workspace`})}function l(){return(0,o.jsx)(n,{label:`Project`,hint:`Use a short name`})}function u(){return(0,o.jsx)(n,{label:`Project`,error:`A project name is required`})}function d(){return(0,o.jsx)(n,{label:`Project`,prefix:`@`})}function f(){return(0,o.jsx)(n,{label:`Project`,suffix:`USD`})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`clearable`}),(0,o.jsx)(n,{label:`Project`,defaultValue:`Aurora`,clearable:e})]})}function m(){let[e,t]=(0,a.useState)(`Aurora`);return(0,o.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value),value:e})}function h(){return(0,o.jsx)(n,{label:`Project`,defaultValue:`Aurora`})}function g(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value)}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function _(){return(0,o.jsx)(n,{label:`Project`,placeholder:`Aurora Studio`})}function v(){return(0,o.jsx)(n,{label:`Project`,disabled:!0})}function y(){return(0,o.jsx)(n,{label:`Project`,readOnly:!0})}function b(){return(0,o.jsx)(n,{label:`Project`,maxLength:8})}function x(){return(0,o.jsx)(n,{label:`Project`,type:`password`})}function S(){let e=[`outlined`,`filled`,`borderless`,`underlined`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{label:`variant`,className:`prop-demo__choice`,size:`sm`,options:e.map((e,t)=>({value:String(t),label:e})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(n,{label:`Project name`,variant:e[t]})]})}function C(){return(0,o.jsx)(n,{label:`Project name`,showCount:!0,maxLength:32})}var w=[{prop:`size`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Input } from 'atelier-ui/input';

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
      <Input label="Project" size={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:c,code:`import { Input } from 'atelier-ui/input';

export default function LabelExample() {
  return <Input label="Workspace" />;
}`},{prop:`hint`,Demo:l,code:`import { Input } from 'atelier-ui/input';

export default function HintExample() {
  return <Input label="Project" hint="Use a short name" />;
}`},{prop:`error`,Demo:u,code:`import { Input } from 'atelier-ui/input';

export default function ErrorExample() {
  return <Input label="Project" error="A project name is required" />;
}`},{prop:`prefix`,Demo:d,code:`import { Input } from 'atelier-ui/input';

export default function PrefixExample() {
  return <Input label="Project" prefix="@" />;
}`},{prop:`suffix`,Demo:f,code:`import { Input } from 'atelier-ui/input';

export default function SuffixExample() {
  return <Input label="Project" suffix="USD" />;
}`},{prop:`clearable`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Input } from 'atelier-ui/input';

export default function ClearableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        clearable
      </Checkbox>
      <Input label="Project" defaultValue="Aurora" clearable={enabled} />
    </>
  );
}`},{prop:`value`,Demo:m,code:`import { useState } from 'react';
import { Input } from 'atelier-ui/input';

export default function ValueExample() {
  const [value, setValue] = useState('Aurora');
  return <Input label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}`},{prop:`defaultValue`,Demo:h,code:`import { Input } from 'atelier-ui/input';

export default function DefaultValueExample() {
  return <Input label="Project" defaultValue="Aurora" />;
}`},{prop:`onChange`,Demo:g,code:`import { useState } from 'react';
import { Input } from 'atelier-ui/input';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Input label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placeholder`,Demo:_,code:`import { Input } from 'atelier-ui/input';

export default function PlaceholderExample() {
  return <Input label="Project" placeholder="Aurora Studio" />;
}`},{prop:`disabled`,Demo:v,code:`import { Input } from 'atelier-ui/input';

export default function DisabledExample() {
  return <Input label="Project" disabled />;
}`},{prop:`readOnly`,Demo:y,code:`import { Input } from 'atelier-ui/input';

export default function ReadOnlyExample() {
  return <Input label="Project" readOnly />;
}`},{prop:`maxLength`,Demo:b,code:`import { Input } from 'atelier-ui/input';

export default function MaxLengthExample() {
  return <Input label="Project" maxLength={8} />;
}`},{prop:`type`,Demo:x,code:`import { Input } from 'atelier-ui/input';

export default function TypeExample() {
  return <Input label="Project" type="password" />;
}`},{prop:`variant`,Demo:S,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Input } from 'atelier-ui/input';

export default function VariantExample() {
  const choices = ["outlined", "filled", "borderless", "underlined"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="variant" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <Input label="Project name" variant={choices[index]} />
  </>;
}`},{prop:`showCount`,Demo:C,code:`import { Input } from 'atelier-ui/input';

export default function ShowCountExample() {
  return <Input label="Project name" showCount maxLength={32} />;
}`}];export{w as default};