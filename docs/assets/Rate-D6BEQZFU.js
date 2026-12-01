import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{Y as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(4);return(0,o.jsx)(i,{label:`Rating`,onChange:t,value:e})}function c(){return(0,o.jsx)(i,{defaultValue:4,label:`Rating`})}function l(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{defaultValue:3,label:`Rating`,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{defaultValue:3,label:`Rating`,onHoverChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){return(0,o.jsx)(i,{defaultValue:3,label:`Rating`,count:7})}function f(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`allowHalf`}),(0,o.jsx)(i,{defaultValue:2.5,label:`Rating`,allowHalf:e})]})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`allowClear`}),(0,o.jsx)(i,{defaultValue:3,label:`Rating`,allowClear:e})]})}function m(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(i,{defaultValue:3,label:`Rating`,disabled:e})]})}function h(){let e=[`lg`,`sm`,`md`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{defaultValue:3,label:`Rating`,size:e[t]})]})}function g(){return(0,o.jsx)(i,{defaultValue:3,label:`Rating`,character:`♥`})}function _(){return(0,o.jsx)(i,{defaultValue:3,label:`Rating`,tooltips:[`1`,`2`,`3`,`4`,`5`]})}function v(){return(0,o.jsx)(i,{defaultValue:3,label:`Workspace`})}var y=[{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function ValueExample() {
  const [value, setValue] = useState(4);
  return <Rate label="Rating" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { Rate } from 'atelier-ui/rate';

export default function DefaultValueExample() {
  return <Rate defaultValue={4} label="Rating" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Rate defaultValue={3} label="Rating" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onHoverChange`,Demo:u,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function OnHoverChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Rate defaultValue={3} label="Rating" onHoverChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`count`,Demo:d,code:`import { Rate } from 'atelier-ui/rate';

export default function CountExample() {
  return <Rate defaultValue={3} label="Rating" count={7} />;
}`},{prop:`allowHalf`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Rate } from 'atelier-ui/rate';

export default function AllowHalfExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowHalf
      </Checkbox>
      <Rate defaultValue={2.5} label="Rating" allowHalf={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Rate } from 'atelier-ui/rate';

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <Rate defaultValue={3} label="Rating" allowClear={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Rate } from 'atelier-ui/rate';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Rate defaultValue={3} label="Rating" disabled={enabled} />
    </>
  );
}`},{prop:`size`,Demo:h,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Rate } from 'atelier-ui/rate';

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
      <Rate defaultValue={3} label="Rating" size={choices[choice]} />
    </>
  );
}`},{prop:`character`,Demo:g,code:`import { Rate } from 'atelier-ui/rate';

export default function CharacterExample() {
  return <Rate defaultValue={3} label="Rating" character="♥" />;
}`},{prop:`tooltips`,Demo:_,code:`import { Rate } from 'atelier-ui/rate';

export default function TooltipsExample() {
  return <Rate defaultValue={3} label="Rating" tooltips={['1', '2', '3', '4', '5']} />;
}`},{prop:`label`,Demo:v,code:`import { Rate } from 'atelier-ui/rate';

export default function LabelExample() {
  return <Rate defaultValue={3} label="Workspace" />;
}`}];export{y as default};