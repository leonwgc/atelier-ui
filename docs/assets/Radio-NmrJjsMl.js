import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{Ft as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{type:`button`,onClick:()=>t(!1),children:`Reset`}),(0,a.jsx)(r,{onChange:e=>t(e.target.checked),checked:e,children:`Aurora Studio`})]})}function c(){return(0,a.jsx)(r,{defaultChecked:!0,children:`Aurora Studio`})}function l(){return(0,a.jsx)(r,{disabled:!0,children:`Aurora Studio`})}function u(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{name:`studio`,children:`Aurora Studio`}),(0,a.jsx)(r,{name:`studio`,children:`Orion`})]})}function d(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{onChange:e=>t(String(e.target.checked)),children:`Aurora Studio`}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var f=[{prop:`children`,Demo:o,code:`import { Radio } from 'atelier-ui/radio';

export default function ChildrenExample() {
  return (
    <Radio>
      <strong>Aurora Studio</strong>
    </Radio>
  );
}`},{prop:`checked`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Radio } from 'atelier-ui/radio';

export default function CheckedExample() {
  const [value, setValue] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setValue(false)}>
        Reset
      </Button>
      <Radio onChange={(event) => setValue(event.target.checked)} checked={value}>
        Aurora Studio
      </Radio>
    </>
  );
}`},{prop:`defaultChecked`,Demo:c,code:`import { Radio } from 'atelier-ui/radio';

export default function DefaultCheckedExample() {
  return <Radio defaultChecked>Aurora Studio</Radio>;
}`},{prop:`disabled`,Demo:l,code:`import { Radio } from 'atelier-ui/radio';

export default function DisabledExample() {
  return <Radio disabled>Aurora Studio</Radio>;
}`},{prop:`name`,Demo:u,code:`import { Radio } from 'atelier-ui/radio';

export default function NameExample() {
  return (
    <>
      <Radio name="studio">Aurora Studio</Radio>
      <Radio name="studio">Orion</Radio>
    </>
  );
}`},{prop:`onChange`,Demo:d,code:`import { useState } from 'react';
import { Radio } from 'atelier-ui/radio';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Radio onChange={(event) => setResult(String(event.target.checked))}>Aurora Studio</Radio>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{f as default};