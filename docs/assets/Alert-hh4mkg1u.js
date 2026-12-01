import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{Mt as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){let e=[`warning`,`error`,`info`,`success`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`variant`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{variant:e[t],children:`Aurora Studio`})]})}function l(){return(0,s.jsx)(a,{title:`Project settings`,children:`Aurora Studio`})}function u(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`closable`}),(0,s.jsx)(a,{closable:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{closable:!0,onClose:()=>t(`onClose`),children:`Aurora Studio`}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){return(0,s.jsx)(a,{children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})}function p(){let[e,t]=(0,o.useState)(!1);return(0,s.jsx)(a,{variant:e?`success`:`warning`,title:e?`Project restored`:`Project archived`,action:!e&&(0,s.jsx)(n,{size:`sm`,onClick:()=>t(!0),children:`Undo`})})}var m=[{prop:`variant`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Alert } from 'atelier-ui/alert';

export default function VariantExample() {
  const choices = ['warning', 'error', 'info', 'success'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="variant"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Alert variant={choices[choice]}>Aurora Studio</Alert>
    </>
  );
}`},{prop:`title`,Demo:l,code:`import { Alert } from 'atelier-ui/alert';

export default function TitleExample() {
  return <Alert title="Project settings">Aurora Studio</Alert>;
}`},{prop:`closable`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Alert } from 'atelier-ui/alert';

export default function ClosableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closable
      </Checkbox>
      <Alert closable={enabled}>Aurora Studio</Alert>
    </>
  );
}`},{prop:`onClose`,Demo:d,code:`import { useState } from 'react';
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
}`},{prop:`children`,Demo:f,code:`import { Alert } from 'atelier-ui/alert';

export default function ChildrenExample() {
  return (
    <Alert>
      <strong>Aurora Studio</strong>
    </Alert>
  );
}`},{prop:`action`,Demo:p,code:`import { Button } from 'atelier-ui/button';
import { useState } from 'react';
import { Alert } from 'atelier-ui/alert';

export default function ActionExample() {
  const [restored, setRestored] = useState(false);
  return <Alert variant={restored ? 'success' : 'warning'} title={restored ? 'Project restored' : 'Project archived'}
    action={!restored && <Button size="sm" onClick={() => setRestored(true)}>Undo</Button>} />;
}`}];export{m as default};