import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{Xt as r,nn as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){let e=[`warning`,`error`,`info`,`success`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`variant`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(r,{variant:e[t],children:`Aurora Studio`})]})}function c(){return(0,o.jsx)(r,{title:`Project settings`,children:`Aurora Studio`})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`closable`}),(0,o.jsx)(r,{closable:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{closable:!0,onClose:()=>t(`onClose`),children:`Aurora Studio`}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){return(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}var f=[{prop:`variant`,Demo:s,code:`import { useState } from 'react';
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
}`},{prop:`title`,Demo:c,code:`import { Alert } from 'atelier-ui/alert';

export default function TitleExample() {
  return <Alert title="Project settings">Aurora Studio</Alert>;
}`},{prop:`closable`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`onClose`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`children`,Demo:d,code:`import { Alert } from 'atelier-ui/alert';

export default function ChildrenExample() {
  return (
    <Alert>
      <strong>Aurora Studio</strong>
    </Alert>
  );
}`}];export{f as default};