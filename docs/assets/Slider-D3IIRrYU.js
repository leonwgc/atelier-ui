import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{tt as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(75);return(0,i.jsx)(n,{label:`Volume`,onChange:t,value:e})}function o(){return(0,i.jsx)(n,{defaultValue:75,label:`Volume`})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:35,label:`Volume`,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:35,label:`Volume`,onChangeComplete:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){return(0,i.jsx)(n,{defaultValue:35,label:`Volume`,min:5})}function u(){return(0,i.jsx)(n,{defaultValue:35,label:`Volume`,max:50})}function d(){return(0,i.jsx)(n,{defaultValue:35,label:`Volume`,step:5})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`range`]}),(0,i.jsx)(n,{defaultValue:[20,65],label:`Volume`,range:e})]})}function p(){return(0,i.jsx)(n,{defaultValue:35,label:`Volume`,marks:{0:`Min`,50:`50%`,100:`Max`}})}function m(){let e=[`always`,`auto`,`none`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`tooltip`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:35,label:`Volume`,tooltip:e[t]})]})}function h(){return(0,i.jsx)(n,{defaultValue:35,label:`Volume`,tooltipFormatter:e=>`${e}%`})}function g(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{defaultValue:35,label:`Volume`,disabled:e})]})}function _(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`vertical`]}),(0,i.jsx)(n,{defaultValue:35,label:`Volume`,vertical:e})]})}function v(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:35,label:`Volume`,size:e[t]})]})}function y(){return(0,i.jsx)(n,{defaultValue:35,label:`Workspace`})}function b(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showValue`]}),(0,i.jsx)(n,{defaultValue:35,label:`Volume`,showValue:e})]})}function x(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`included`]}),(0,i.jsx)(n,{defaultValue:35,label:`Volume`,included:e})]})}var S=[{prop:`value`,Demo:a,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function ValueExample() {
  const [value, setValue] = useState(75);
  return <Slider label="Volume" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:o,code:`import { Slider } from 'atelier-ui/slider';

export default function DefaultValueExample() {
  return <Slider defaultValue={75} label="Volume" />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Slider defaultValue={35} label="Volume" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onChangeComplete`,Demo:c,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function OnChangeCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Slider
        defaultValue={35}
        label="Volume"
        onChangeComplete={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`min`,Demo:l,code:`import { Slider } from 'atelier-ui/slider';

export default function MinExample() {
  return <Slider defaultValue={35} label="Volume" min={5} />;
}`},{prop:`max`,Demo:u,code:`import { Slider } from 'atelier-ui/slider';

export default function MaxExample() {
  return <Slider defaultValue={35} label="Volume" max={50} />;
}`},{prop:`step`,Demo:d,code:`import { Slider } from 'atelier-ui/slider';

export default function StepExample() {
  return <Slider defaultValue={35} label="Volume" step={5} />;
}`},{prop:`range`,Demo:f,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function RangeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        range
      </label>
      <Slider defaultValue={[20, 65]} label="Volume" range={enabled} />
    </>
  );
}`},{prop:`marks`,Demo:p,code:`import { Slider } from 'atelier-ui/slider';

export default function MarksExample() {
  return <Slider defaultValue={35} label="Volume" marks={{ 0: 'Min', 50: '50%', 100: 'Max' }} />;
}`},{prop:`tooltip`,Demo:m,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function TooltipExample() {
  const choices = ['always', 'auto', 'none'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        tooltip{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Slider defaultValue={35} label="Volume" tooltip={choices[choice]} />
    </>
  );
}`},{prop:`tooltipFormatter`,Demo:h,code:`import { Slider } from 'atelier-ui/slider';

export default function TooltipFormatterExample() {
  return <Slider defaultValue={35} label="Volume" tooltipFormatter={(value) => \`\${value}%\`} />;
}`},{prop:`disabled`,Demo:g,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Slider defaultValue={35} label="Volume" disabled={enabled} />
    </>
  );
}`},{prop:`vertical`,Demo:_,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        vertical
      </label>
      <Slider defaultValue={35} label="Volume" vertical={enabled} />
    </>
  );
}`},{prop:`size`,Demo:v,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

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
      <Slider defaultValue={35} label="Volume" size={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:y,code:`import { Slider } from 'atelier-ui/slider';

export default function LabelExample() {
  return <Slider defaultValue={35} label="Workspace" />;
}`},{prop:`showValue`,Demo:b,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function ShowValueExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showValue
      </label>
      <Slider defaultValue={35} label="Volume" showValue={enabled} />
    </>
  );
}`},{prop:`included`,Demo:x,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function IncludedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        included
      </label>
      <Slider defaultValue={35} label="Volume" included={enabled} />
    </>
  );
}`}];export{S as default};