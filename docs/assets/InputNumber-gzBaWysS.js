import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{rt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(24);return(0,i.jsx)(n,{label:`Seats`,onChange:t,value:e})}function o(){return(0,i.jsx)(n,{defaultValue:24,label:`Seats`})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:12,label:`Seats`,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,min:5})}function l(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,max:50})}function u(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,step:5})}function d(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,precision:2})}function f(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:12,label:`Seats`,size:e[t]})]})}function p(){let e=[`warning`,`error`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:12,label:`Seats`,status:e[t]})]})}function m(){return(0,i.jsx)(n,{defaultValue:12,label:`Workspace`})}function h(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,hint:`Use a short name`})}function g(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,error:`A project name is required`})}function _(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,prefix:`@`})}function v(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,suffix:`USD`})}function y(){let e=[`inline`,`stacked`,!1],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`controls`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:12,label:`Seats`,controls:e[t]})]})}function b(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`keyboard`]}),(0,i.jsx)(n,{defaultValue:12,label:`Seats`,keyboard:e})]})}function x(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,formatter:e=>`$ ${e}`})}function S(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,parser:e=>Number(e.replace(/[^0-9.]/g,``))})}function C(){return(0,i.jsx)(n,{defaultValue:12,label:`Seats`,disabled:!0})}function w(){return(0,i.jsx)(n,{label:`Seats`,placeholder:`Aurora Studio`})}var T=[{prop:`value`,Demo:a,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

export default function ValueExample() {
  const [value, setValue] = useState<number | null>(24);
  return <InputNumber label="Seats" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:o,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function DefaultValueExample() {
  return <InputNumber defaultValue={24} label="Seats" />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputNumber defaultValue={12} label="Seats" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`min`,Demo:c,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function MinExample() {
  return <InputNumber defaultValue={12} label="Seats" min={5} />;
}`},{prop:`max`,Demo:l,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function MaxExample() {
  return <InputNumber defaultValue={12} label="Seats" max={50} />;
}`},{prop:`step`,Demo:u,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function StepExample() {
  return <InputNumber defaultValue={12} label="Seats" step={5} />;
}`},{prop:`precision`,Demo:d,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function PrecisionExample() {
  return <InputNumber defaultValue={12} label="Seats" precision={2} />;
}`},{prop:`size`,Demo:f,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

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
      <InputNumber defaultValue={12} label="Seats" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:p,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

export default function StatusExample() {
  const choices = ['warning', 'error'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <InputNumber defaultValue={12} label="Seats" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:m,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function LabelExample() {
  return <InputNumber defaultValue={12} label="Workspace" />;
}`},{prop:`hint`,Demo:h,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function HintExample() {
  return <InputNumber defaultValue={12} label="Seats" hint="Use a short name" />;
}`},{prop:`error`,Demo:g,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function ErrorExample() {
  return <InputNumber defaultValue={12} label="Seats" error="A project name is required" />;
}`},{prop:`prefix`,Demo:_,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function PrefixExample() {
  return <InputNumber defaultValue={12} label="Seats" prefix="@" />;
}`},{prop:`suffix`,Demo:v,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function SuffixExample() {
  return <InputNumber defaultValue={12} label="Seats" suffix="USD" />;
}`},{prop:`controls`,Demo:y,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

export default function ControlsExample() {
  const choices = ['inline', 'stacked', false] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        controls{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <InputNumber defaultValue={12} label="Seats" controls={choices[choice]} />
    </>
  );
}`},{prop:`keyboard`,Demo:b,code:`import { useState } from 'react';
import { InputNumber } from 'atelier-ui/input-number';

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        keyboard
      </label>
      <InputNumber defaultValue={12} label="Seats" keyboard={enabled} />
    </>
  );
}`},{prop:`formatter`,Demo:x,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function FormatterExample() {
  return <InputNumber defaultValue={12} label="Seats" formatter={(value) => \`$ \${value}\`} />;
}`},{prop:`parser`,Demo:S,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function ParserExample() {
  return (
    <InputNumber defaultValue={12} label="Seats" parser={(text) => Number(text.replace(/[^0-9.]/g, ''))} />
  );
}`},{prop:`disabled`,Demo:C,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function DisabledExample() {
  return <InputNumber defaultValue={12} label="Seats" disabled />;
}`},{prop:`placeholder`,Demo:w,code:`import { InputNumber } from 'atelier-ui/input-number';

export default function PlaceholderExample() {
  return <InputNumber label="Seats" placeholder="Aurora Studio" />;
}`}];export{T as default};