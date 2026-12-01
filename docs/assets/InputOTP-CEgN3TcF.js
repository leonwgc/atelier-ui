import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{Bt as r}from"./index-Xcosv4wj.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{ariaLabel:`PIN`,length:4})}function s(){let[e,t]=(0,i.useState)(`24`);return(0,a.jsx)(r,{ariaLabel:`PIN`,onChange:t,value:e})}function c(){return(0,a.jsx)(r,{ariaLabel:`PIN`,defaultValue:`24`})}function l(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{ariaLabel:`PIN`,onChange:e=>t(e??``)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{ariaLabel:`PIN`,length:3,onComplete:e=>t(e??``)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,a.jsx)(r,{ariaLabel:`PIN`,disabled:e})]})}function f(){return(0,a.jsx)(r,{ariaLabel:`PIN`,autoFocus:!0})}function p(){return(0,a.jsx)(r,{ariaLabel:`Workspace verification code`})}function m(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,a.jsx)(r,{ariaLabel:`PIN`,className:`studio-accent`})]})}var h=[{prop:`length`,Demo:o,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function LengthExample() {
  return <InputOTP ariaLabel="PIN" length={4} />;
}`},{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { InputOTP } from 'atelier-ui/input-otp';

export default function ValueExample() {
  const [value, setValue] = useState('24');
  return <InputOTP ariaLabel="PIN" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function DefaultValueExample() {
  return <InputOTP ariaLabel="PIN" defaultValue="24" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { InputOTP } from 'atelier-ui/input-otp';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputOTP ariaLabel="PIN" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onComplete`,Demo:u,code:`import { useState } from 'react';
import { InputOTP } from 'atelier-ui/input-otp';

export default function OnCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputOTP ariaLabel="PIN" length={3} onComplete={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`disabled`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { InputOTP } from 'atelier-ui/input-otp';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <InputOTP ariaLabel="PIN" disabled={enabled} />
    </>
  );
}`},{prop:`autoFocus`,Demo:f,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function AutoFocusExample() {
  return <InputOTP ariaLabel="PIN" autoFocus />;
}`},{prop:`ariaLabel`,Demo:p,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function AriaLabelExample() {
  return <InputOTP ariaLabel="Workspace verification code" />;
}`},{prop:`className`,Demo:m,code:`import { InputOTP } from 'atelier-ui/input-otp';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <InputOTP ariaLabel="PIN" className="studio-accent" />
    </>
  );
}`}];export{h as default};