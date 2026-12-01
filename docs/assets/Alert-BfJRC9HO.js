import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Xt as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let e=[`warning`,`error`,`info`,`success`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`variant`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{variant:e[t],children:`Aurora Studio`})]})}function o(){return(0,i.jsx)(n,{title:`Project settings`,children:`Aurora Studio`})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`closable`]}),(0,i.jsx)(n,{closable:e,children:`Aurora Studio`})]})}function c(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{closable:!0,onClose:()=>t(`onClose`),children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}var u=[{prop:`variant`,Demo:a,code:`import { useState } from 'react';
import { Alert } from 'atelier-ui/alert';

export default function VariantExample() {
  const choices = ['warning', 'error', 'info', 'success'] as const;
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
      <Alert variant={choices[choice]}>Aurora Studio</Alert>
    </>
  );
}`},{prop:`title`,Demo:o,code:`import { Alert } from 'atelier-ui/alert';

export default function TitleExample() {
  return <Alert title="Project settings">Aurora Studio</Alert>;
}`},{prop:`closable`,Demo:s,code:`import { useState } from 'react';
import { Alert } from 'atelier-ui/alert';

export default function ClosableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closable
      </label>
      <Alert closable={enabled}>Aurora Studio</Alert>
    </>
  );
}`},{prop:`onClose`,Demo:c,code:`import { useState } from 'react';
import { Alert } from 'atelier-ui/alert';

export default function OnCloseExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Alert closable onClose={() => setResult('onClose')}>
        Aurora Studio
      </Alert>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`children`,Demo:l,code:`import { Alert } from 'atelier-ui/alert';

export default function ChildrenExample() {
  return (
    <Alert>
      <strong>Aurora Studio</strong>
    </Alert>
  );
}`}];export{u as default};