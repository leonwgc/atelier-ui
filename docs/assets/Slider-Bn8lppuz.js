import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{J as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(75);return(0,o.jsx)(i,{label:`Volume`,onChange:t,value:e})}function c(){return(0,o.jsx)(i,{defaultValue:75,label:`Volume`})}function l(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{defaultValue:35,label:`Volume`,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{defaultValue:35,label:`Volume`,onChangeComplete:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){return(0,o.jsx)(i,{defaultValue:35,label:`Volume`,min:5})}function f(){return(0,o.jsx)(i,{defaultValue:35,label:`Volume`,max:50})}function p(){return(0,o.jsx)(i,{defaultValue:35,label:`Volume`,step:5})}function m(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`range`}),(0,o.jsx)(i,{defaultValue:[20,65],label:`Volume`,range:e})]})}function h(){return(0,o.jsx)(i,{defaultValue:35,label:`Volume`,marks:{0:`Min`,50:`50%`,100:`Max`}})}function g(){let e=[`always`,`auto`,`none`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`tooltip`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{defaultValue:35,label:`Volume`,tooltip:e[t]})]})}function _(){return(0,o.jsx)(i,{defaultValue:35,label:`Volume`,tooltipFormatter:e=>`${e}%`})}function v(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(i,{defaultValue:35,label:`Volume`,disabled:e})]})}function y(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`vertical`}),(0,o.jsx)(i,{defaultValue:35,label:`Volume`,vertical:e})]})}function b(){let e=[`lg`,`sm`,`md`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{defaultValue:35,label:`Volume`,size:e[t]})]})}function x(){return(0,o.jsx)(i,{defaultValue:35,label:`Workspace`})}function S(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`showValue`}),(0,o.jsx)(i,{defaultValue:35,label:`Volume`,showValue:e})]})}function C(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`included`}),(0,o.jsx)(i,{defaultValue:35,label:`Volume`,included:e})]})}var w=[{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function ValueExample() {
  const [value, setValue] = useState(75);
  return <Slider label="Volume" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { Slider } from 'atelier-ui/slider';

export default function DefaultValueExample() {
  return <Slider defaultValue={75} label="Volume" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { Slider } from 'atelier-ui/slider';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Slider defaultValue={35} label="Volume" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onChangeComplete`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`min`,Demo:d,code:`import { Slider } from 'atelier-ui/slider';

export default function MinExample() {
  return <Slider defaultValue={35} label="Volume" min={5} />;
}`},{prop:`max`,Demo:f,code:`import { Slider } from 'atelier-ui/slider';

export default function MaxExample() {
  return <Slider defaultValue={35} label="Volume" max={50} />;
}`},{prop:`step`,Demo:p,code:`import { Slider } from 'atelier-ui/slider';

export default function StepExample() {
  return <Slider defaultValue={35} label="Volume" step={5} />;
}`},{prop:`range`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Slider } from 'atelier-ui/slider';

export default function RangeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        range
      </Checkbox>
      <Slider defaultValue={[20, 65]} label="Volume" range={enabled} />
    </>
  );
}`},{prop:`marks`,Demo:h,code:`import { Slider } from 'atelier-ui/slider';

export default function MarksExample() {
  return <Slider defaultValue={35} label="Volume" marks={{ 0: 'Min', 50: '50%', 100: 'Max' }} />;
}`},{prop:`tooltip`,Demo:g,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Slider } from 'atelier-ui/slider';

export default function TooltipExample() {
  const choices = ['always', 'auto', 'none'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="tooltip"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Slider defaultValue={35} label="Volume" tooltip={choices[choice]} />
    </>
  );
}`},{prop:`tooltipFormatter`,Demo:_,code:`import { Slider } from 'atelier-ui/slider';

export default function TooltipFormatterExample() {
  return <Slider defaultValue={35} label="Volume" tooltipFormatter={(value) => \`\${value}%\`} />;
}`},{prop:`disabled`,Demo:v,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Slider } from 'atelier-ui/slider';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Slider defaultValue={35} label="Volume" disabled={enabled} />
    </>
  );
}`},{prop:`vertical`,Demo:y,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Slider } from 'atelier-ui/slider';

export default function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        vertical
      </Checkbox>
      <Slider defaultValue={35} label="Volume" vertical={enabled} />
    </>
  );
}`},{prop:`size`,Demo:b,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Slider } from 'atelier-ui/slider';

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
      <Slider defaultValue={35} label="Volume" size={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:x,code:`import { Slider } from 'atelier-ui/slider';

export default function LabelExample() {
  return <Slider defaultValue={35} label="Workspace" />;
}`},{prop:`showValue`,Demo:S,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Slider } from 'atelier-ui/slider';

export default function ShowValueExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showValue
      </Checkbox>
      <Slider defaultValue={35} label="Volume" showValue={enabled} />
    </>
  );
}`},{prop:`included`,Demo:C,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Slider } from 'atelier-ui/slider';

export default function IncludedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        included
      </Checkbox>
      <Slider defaultValue={35} label="Volume" included={enabled} />
    </>
  );
}`}];export{w as default};