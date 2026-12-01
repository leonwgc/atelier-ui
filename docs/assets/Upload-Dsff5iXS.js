import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{jt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{accept:`.png,.jpg`})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`multiple`]}),(0,i.jsx)(n,{multiple:e})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{disabled:e})]})}function c(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{onChange:e=>t(e.map(e=>e.name).join(`, `))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var l=[{prop:`accept`,Demo:a,code:`import { Upload } from 'atelier-ui/upload';

export default function AcceptExample() {
  return <Upload accept=".png,.jpg" />;
}`},{prop:`multiple`,Demo:o,code:`import { useState } from 'react';
import { Upload } from 'atelier-ui/upload';

export default function MultipleExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        multiple
      </label>
      <Upload multiple={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:s,code:`import { useState } from 'react';
import { Upload } from 'atelier-ui/upload';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Upload disabled={enabled} />
    </>
  );
}`},{prop:`onChange`,Demo:c,code:`import { useState } from 'react';
import { Upload } from 'atelier-ui/upload';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Upload onChange={(files) => setResult(files.map((file) => file.name).join(', '))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{l as default};