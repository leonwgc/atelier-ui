import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{nt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(4);return(0,i.jsx)(n,{label:`Rating`,onChange:t,value:e})}function o(){return(0,i.jsx)(n,{defaultValue:4,label:`Rating`})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:3,label:`Rating`,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:3,label:`Rating`,onHoverChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){return(0,i.jsx)(n,{defaultValue:3,label:`Rating`,count:7})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowHalf`]}),(0,i.jsx)(n,{defaultValue:2.5,label:`Rating`,allowHalf:e})]})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowClear`]}),(0,i.jsx)(n,{defaultValue:3,label:`Rating`,allowClear:e})]})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{defaultValue:3,label:`Rating`,disabled:e})]})}function p(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:3,label:`Rating`,size:e[t]})]})}function m(){return(0,i.jsx)(n,{defaultValue:3,label:`Rating`,character:`♥`})}function h(){return(0,i.jsx)(n,{defaultValue:3,label:`Rating`,tooltips:[`1`,`2`,`3`,`4`,`5`]})}function g(){return(0,i.jsx)(n,{defaultValue:3,label:`Workspace`})}var _=[{prop:`value`,Demo:a,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function ValueExample() {
  const [value, setValue] = useState(4);
  return <Rate label="Rating" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:o,code:`import { Rate } from 'atelier-ui/rate';

export default function DefaultValueExample() {
  return <Rate defaultValue={4} label="Rating" />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Rate defaultValue={3} label="Rating" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onHoverChange`,Demo:c,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function OnHoverChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Rate defaultValue={3} label="Rating" onHoverChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`count`,Demo:l,code:`import { Rate } from 'atelier-ui/rate';

export default function CountExample() {
  return <Rate defaultValue={3} label="Rating" count={7} />;
}`},{prop:`allowHalf`,Demo:u,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function AllowHalfExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowHalf
      </label>
      <Rate defaultValue={2.5} label="Rating" allowHalf={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:d,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
      <Rate defaultValue={3} label="Rating" allowClear={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:f,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Rate defaultValue={3} label="Rating" disabled={enabled} />
    </>
  );
}`},{prop:`size`,Demo:p,code:`import { useState } from 'react';
import { Rate } from 'atelier-ui/rate';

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
      <Rate defaultValue={3} label="Rating" size={choices[choice]} />
    </>
  );
}`},{prop:`character`,Demo:m,code:`import { Rate } from 'atelier-ui/rate';

export default function CharacterExample() {
  return <Rate defaultValue={3} label="Rating" character="♥" />;
}`},{prop:`tooltips`,Demo:h,code:`import { Rate } from 'atelier-ui/rate';

export default function TooltipsExample() {
  return <Rate defaultValue={3} label="Rating" tooltips={['1', '2', '3', '4', '5']} />;
}`},{prop:`label`,Demo:g,code:`import { Rate } from 'atelier-ui/rate';

export default function LabelExample() {
  return <Rate defaultValue={3} label="Workspace" />;
}`}];export{_ as default};