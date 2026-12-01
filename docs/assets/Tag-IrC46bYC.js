import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{jt as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){let e=[`success`,`primary`,`danger`,`warning`,`neutral`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`variant`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{variant:e[t],children:`Aurora Studio`})]})}function c(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`closable`}),(0,o.jsx)(i,{closable:e,children:`Aurora Studio`})]})}function l(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{closable:!0,onClose:()=>t(`onClose`),children:`Aurora Studio`}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){return(0,o.jsx)(i,{children:(0,o.jsx)(`strong`,{children:`Review`})})}var d=[{prop:`variant`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Tag } from 'atelier-ui/tag';

export default function VariantExample() {
  const choices = ['success', 'primary', 'danger', 'warning', 'neutral'] as const;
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
      <Tag variant={choices[choice]}>Aurora Studio</Tag>
    </>
  );
}`},{prop:`closable`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tag } from 'atelier-ui/tag';

export default function ClosableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closable
      </Checkbox>
      <Tag closable={enabled}>Aurora Studio</Tag>
    </>
  );
}`},{prop:`onClose`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`children`,Demo:u,code:`import { Tag } from 'atelier-ui/tag';

export default function ChildrenExample() {
  return (
    <Tag>
      <strong>Review</strong>
    </Tag>
  );
}`}];export{d as default};