import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{t as r}from"./InputNumber-CynUAogu.js";import{Rt as i}from"./index-Xcosv4wj.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(24);return(0,o.jsx)(r,{label:`Seats`,onChange:t,value:e})}function c(){return(0,o.jsx)(r,{defaultValue:24,label:`Seats`})}function l(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{defaultValue:12,label:`Seats`,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,min:5})}function d(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,max:50})}function f(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,step:5})}function p(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,precision:2})}function m(){let e=[`lg`,`sm`,`md`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{defaultValue:12,label:`Seats`,size:e[t]})]})}function h(){let e=[`warning`,`error`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{defaultValue:12,label:`Seats`,status:e[t]})]})}function g(){return(0,o.jsx)(r,{defaultValue:12,label:`Workspace`})}function _(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,hint:`Use a short name`})}function v(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,error:`A project name is required`})}function y(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,prefix:`@`})}function b(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,suffix:`USD`})}function x(){let e=[`inline`,`stacked`,!1],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{className:`prop-demo__choice`,label:`controls`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{defaultValue:12,label:`Seats`,controls:e[t]})]})}function S(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`keyboard`}),(0,o.jsx)(r,{defaultValue:12,label:`Seats`,keyboard:e})]})}function C(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,formatter:e=>`$ ${e}`})}function w(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,parser:e=>Number(e.replace(/[^0-9.]/g,``))})}function T(){return(0,o.jsx)(r,{defaultValue:12,label:`Seats`,disabled:!0})}function E(){return(0,o.jsx)(r,{label:`Seats`,placeholder:`Aurora Studio`})}var D=[{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

export default function ValueExample() {
  const [value, setValue] = useState<number | null>(24);
  return <InputNumber label="Seats" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function DefaultValueExample() {
  return <InputNumber defaultValue={24} label="Seats" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputNumber defaultValue={12} label="Seats" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`min`,Demo:u,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function MinExample() {
  return <InputNumber defaultValue={12} label="Seats" min={5} />;
}`},{prop:`max`,Demo:d,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function MaxExample() {
  return <InputNumber defaultValue={12} label="Seats" max={50} />;
}`},{prop:`step`,Demo:f,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function StepExample() {
  return <InputNumber defaultValue={12} label="Seats" step={5} />;
}`},{prop:`precision`,Demo:p,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function PrecisionExample() {
  return <InputNumber defaultValue={12} label="Seats" precision={2} />;
}`},{prop:`size`,Demo:m,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { InputNumber } from 'atelier-ui/input-number';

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
      <InputNumber defaultValue={12} label="Seats" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:h,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { InputNumber } from 'atelier-ui/input-number';

export default function StatusExample() {
  const choices = ['warning', 'error'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <InputNumber defaultValue={12} label="Seats" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:g,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function LabelExample() {
  return <InputNumber defaultValue={12} label="Workspace" />;
}`},{prop:`hint`,Demo:_,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function HintExample() {
  return <InputNumber defaultValue={12} label="Seats" hint="Use a short name" />;
}`},{prop:`error`,Demo:v,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function ErrorExample() {
  return <InputNumber defaultValue={12} label="Seats" error="A project name is required" />;
}`},{prop:`prefix`,Demo:y,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function PrefixExample() {
  return <InputNumber defaultValue={12} label="Seats" prefix="@" />;
}`},{prop:`suffix`,Demo:b,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function SuffixExample() {
  return <InputNumber defaultValue={12} label="Seats" suffix="USD" />;
}`},{prop:`controls`,Demo:x,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { InputNumber } from 'atelier-ui/input-number';

export default function ControlsExample() {
  const choices = ['inline', 'stacked', false] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="controls"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <InputNumber defaultValue={12} label="Seats" controls={choices[choice]} />
    </>
  );
}`},{prop:`keyboard`,Demo:S,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { InputNumber } from 'atelier-ui/input-number';

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        keyboard
      </Checkbox>
      <InputNumber defaultValue={12} label="Seats" keyboard={enabled} />
    </>
  );
}`},{prop:`formatter`,Demo:C,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function FormatterExample() {
  return <InputNumber defaultValue={12} label="Seats" formatter={(value) => \`$ \${value}\`} />;
}`},{prop:`parser`,Demo:w,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function ParserExample() {
  return (
    <InputNumber defaultValue={12} label="Seats" parser={(text) => Number(text.replace(/[^0-9.]/g, ''))} />
  );
}`},{prop:`disabled`,Demo:T,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function DisabledExample() {
  return <InputNumber defaultValue={12} label="Seats" disabled />;
}`},{prop:`placeholder`,Demo:E,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function PlaceholderExample() {
  return <InputNumber label="Seats" placeholder="Aurora Studio" />;
}`}];export{D as default};