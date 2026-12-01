import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{ht as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{accept:`.png,.jpg`})}function s(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`multiple`}),(0,a.jsx)(r,{multiple:e})]})}function c(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,a.jsx)(r,{disabled:e})]})}function l(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{onChange:e=>t(e.map(e=>e.name).join(`, `))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){return(0,a.jsx)(r,{multiple:!0,maxCount:2,"aria-label":`Choose up to two attachments`})}function d(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`Simulate a failed upload`}),(0,a.jsx)(r,{multiple:!0,customRequest:async({signal:t,onProgress:n})=>{for(let r of[25,50,75,100]){if(await new Promise(e=>setTimeout(e,180)),t.throwIfAborted(),e)throw Error(`Simulated upload failure`);n(r)}}})]})}function f(){return(0,a.jsx)(r,{directory:!0,"aria-label":`Select a project folder`})}function p(){return(0,a.jsx)(r,{multiple:!0,pastable:!0,"aria-label":`Focus the choose button, then paste files`})}function m(){return(0,a.jsx)(r,{multiple:!0,listType:`picture`,accept:`image/*`})}var h=[{prop:`accept`,Demo:o,code:`import { Upload } from 'atelier-ui/upload';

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
}`},{prop:`maxCount`,Demo:u,code:`import { Upload } from 'atelier-ui/upload';

export default function MaxCountExample() {
  return <Upload multiple maxCount={2} aria-label="Choose up to two attachments" />;
}`},{prop:`customRequest`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Upload } from 'atelier-ui/upload';

export default function CustomRequestExample() {
  const [fail, setFail] = useState(false);
  return <>
    <Checkbox checked={fail} onChange={event => setFail(event.target.checked)}>Simulate a failed upload</Checkbox>
    <Upload multiple customRequest={async ({ signal, onProgress }) => {
      // Simulate the transport locally. A real adapter can pass the signal to fetch.
      for (const percent of [25, 50, 75, 100]) {
        await new Promise(resolve => setTimeout(resolve, 180));
        signal.throwIfAborted();
        if (fail) throw new Error('Simulated upload failure');
        onProgress(percent);
      }
    }} />
  </>;
}`},{prop:`directory`,Demo:f,code:`import { Upload } from 'atelier-ui/upload';

export default function DirectoryExample() {
  return <Upload directory aria-label="Select a project folder" />;
}`},{prop:`pastable`,Demo:p,code:`import { Upload } from 'atelier-ui/upload';

export default function PastableExample() {
  return <Upload multiple pastable aria-label="Focus the choose button, then paste files" />;
}`},{prop:`listType`,Demo:m,code:`import { Upload } from 'atelier-ui/upload';

export default function ListTypeExample() {
  return <Upload multiple listType="picture" accept="image/*" />;
}`}];export{h as default};