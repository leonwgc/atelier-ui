import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Subscribe`})})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsx)(n,{onChange:e=>t(e.target.checked),checked:e,children:`Aurora Studio`})}function s(){return(0,i.jsx)(n,{defaultChecked:!0,children:`Aurora Studio`})}function c(){return(0,i.jsx)(n,{disabled:!0,children:`Aurora Studio`})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{onChange:e=>t(String(e.target.checked)),children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsx)(n,{indeterminate:e,onChange:()=>t(!1),children:`Select all`})}var d=[{prop:`children`,Demo:a,code:`import { Checkbox } from 'atelier-ui/checkbox';

export default function ChildrenExample() {
  return (
    <Checkbox>
      <strong>Subscribe</strong>
    </Checkbox>
  );
}`},{prop:`checked`,Demo:o,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';

export default function CheckedExample() {
  const [value, setValue] = useState(true);
  return (
    <Checkbox onChange={(event) => setValue(event.target.checked)} checked={value}>
      Aurora Studio
    </Checkbox>
  );
}`},{prop:`defaultChecked`,Demo:s,code:`import { Checkbox } from 'atelier-ui/checkbox';

export default function DefaultCheckedExample() {
  return <Checkbox defaultChecked>Aurora Studio</Checkbox>;
}`},{prop:`disabled`,Demo:c,code:`import { Checkbox } from 'atelier-ui/checkbox';

export default function DisabledExample() {
  return <Checkbox disabled>Aurora Studio</Checkbox>;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Checkbox onChange={(event) => setResult(String(event.target.checked))}>Aurora Studio</Checkbox>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`indeterminate`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';

export default function IndeterminateExample() {
  const [partial, setPartial] = useState(true);
  return <Checkbox indeterminate={partial} onChange={() => setPartial(false)}>Select all</Checkbox>;
}`}];export{d as default};