import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{jt as n,nn as r}from"./index-DklxuPHj.js";var i=e(),a=t();function o(){return(0,a.jsx)(n,{accept:`.png,.jpg`})}function s(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`multiple`}),(0,a.jsx)(n,{multiple:e})]})}function c(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,a.jsx)(n,{disabled:e})]})}function l(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{onChange:e=>t(e.map(e=>e.name).join(`, `))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var u=[{prop:`accept`,Demo:o,code:`import { Upload } from 'atelier-ui/upload';

export default function AcceptExample() {
  return <Upload accept=".png,.jpg" />;
}`},{prop:`multiple`,Demo:s,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Upload } from 'atelier-ui/upload';

export default function MultipleExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        multiple
      </Checkbox>
      <Upload multiple={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Upload } from 'atelier-ui/upload';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Upload disabled={enabled} />
    </>
  );
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { Upload } from 'atelier-ui/upload';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Upload onChange={(files) => setResult(files.map((file) => file.name).join(', '))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{u as default};