import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{en as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(!1),children:`Reset`}),(0,i.jsx)(n,{onChange:e=>t(e.target.checked),checked:e,children:`Aurora Studio`})]})}function s(){return(0,i.jsx)(n,{defaultChecked:!0,children:`Aurora Studio`})}function c(){return(0,i.jsx)(n,{disabled:!0,children:`Aurora Studio`})}function l(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{name:`studio`,children:`Aurora Studio`}),(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`radio`,name:`studio`}),`Orion`]})]})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{onChange:e=>t(String(e.target.checked)),children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var d=[{prop:`children`,Demo:a,code:`import { Radio } from 'atelier-ui/radio';

export default function ChildrenExample() {
  return (
    <Radio>
      <strong>Aurora Studio</strong>
    </Radio>
  );
}`},{prop:`checked`,Demo:o,code:`import { useState } from 'react';
import { Radio } from 'atelier-ui/radio';

export default function CheckedExample() {
  const [value, setValue] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setValue(false)}>
        Reset
      </button>
      <Radio onChange={(event) => setValue(event.target.checked)} checked={value}>
        Aurora Studio
      </Radio>
    </>
  );
}`},{prop:`defaultChecked`,Demo:s,code:`import { Radio } from 'atelier-ui/radio';

export default function DefaultCheckedExample() {
  return <Radio defaultChecked>Aurora Studio</Radio>;
}`},{prop:`disabled`,Demo:c,code:`import { Radio } from 'atelier-ui/radio';

export default function DisabledExample() {
  return <Radio disabled>Aurora Studio</Radio>;
}`},{prop:`name`,Demo:l,code:`import { Radio } from 'atelier-ui/radio';

export default function NameExample() {
  return (
    <>
      <Radio name="studio">Aurora Studio</Radio>
      <label>
        <input type="radio" name="studio" />
        Orion
      </label>
    </>
  );
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { Radio } from 'atelier-ui/radio';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Radio onChange={(event) => setResult(String(event.target.checked))}>Aurora Studio</Radio>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{d as default};