import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Yt as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let e=[`success`,`primary`,`danger`,`warning`,`neutral`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`variant`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{variant:e[t],children:`Aurora Studio`})]})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`closable`]}),(0,i.jsx)(n,{closable:e,children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{closable:!0,onClose:()=>t(`onClose`),children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Review`})})}var l=[{prop:`variant`,Demo:a,code:`import { useState } from 'react';
import { Tag } from 'atelier-ui/tag';

export default function VariantExample() {
  const choices = ['success', 'primary', 'danger', 'warning', 'neutral'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        variant{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Tag variant={choices[choice]}>Aurora Studio</Tag>
    </>
  );
}`},{prop:`closable`,Demo:o,code:`import { useState } from 'react';
import { Tag } from 'atelier-ui/tag';

export default function ClosableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closable
      </label>
      <Tag closable={enabled}>Aurora Studio</Tag>
    </>
  );
}`},{prop:`onClose`,Demo:s,code:`import { useState } from 'react';
import { Tag } from 'atelier-ui/tag';

export default function OnCloseExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tag closable onClose={() => setResult('onClose')}>
        Aurora Studio
      </Tag>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`children`,Demo:c,code:`import { Tag } from 'atelier-ui/tag';

export default function ChildrenExample() {
  return (
    <Tag>
      <strong>Review</strong>
    </Tag>
  );
}`}];export{l as default};