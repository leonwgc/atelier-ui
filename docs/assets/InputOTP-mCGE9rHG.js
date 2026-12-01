import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{on as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{ariaLabel:`PIN`,length:4})}function o(){let[e,t]=(0,r.useState)(`24`);return(0,i.jsx)(n,{ariaLabel:`PIN`,onChange:t,value:e})}function s(){return(0,i.jsx)(n,{ariaLabel:`PIN`,defaultValue:`24`})}function c(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{ariaLabel:`PIN`,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{ariaLabel:`PIN`,length:3,onComplete:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{ariaLabel:`PIN`,disabled:e})]})}function d(){return(0,i.jsx)(n,{ariaLabel:`PIN`,autoFocus:!0})}function f(){return(0,i.jsx)(n,{ariaLabel:`Workspace verification code`})}function p(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{ariaLabel:`PIN`,className:`studio-accent`})]})}var m=[{prop:`length`,Demo:a,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function LengthExample() {
  return <InputOTP ariaLabel="PIN" length={4} />;
}`},{prop:`value`,Demo:o,code:`import { useState } from 'react';
import { InputOTP } from 'atelier-ui/input-otp';

export default function ValueExample() {
  const [value, setValue] = useState('24');
  return <InputOTP ariaLabel="PIN" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:s,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function DefaultValueExample() {
  return <InputOTP ariaLabel="PIN" defaultValue="24" />;
}`},{prop:`onChange`,Demo:c,code:`import { useState } from 'react';
import { InputOTP } from 'atelier-ui/input-otp';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputOTP ariaLabel="PIN" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onComplete`,Demo:l,code:`import { useState } from 'react';
import { InputOTP } from 'atelier-ui/input-otp';

export default function OnCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputOTP ariaLabel="PIN" length={3} onComplete={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`disabled`,Demo:u,code:`import { useState } from 'react';
import { InputOTP } from 'atelier-ui/input-otp';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <InputOTP ariaLabel="PIN" disabled={enabled} />
    </>
  );
}`},{prop:`autoFocus`,Demo:d,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function AutoFocusExample() {
  return <InputOTP ariaLabel="PIN" autoFocus />;
}`},{prop:`ariaLabel`,Demo:f,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function AriaLabelExample() {
  return <InputOTP ariaLabel="Workspace verification code" />;
}`},{prop:`className`,Demo:p,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <InputOTP ariaLabel="PIN" className="studio-accent" />
    </>
  );
}`}];export{m as default};