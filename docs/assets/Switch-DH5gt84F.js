import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{$t as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{"aria-label":`Studio`,defaultChecked:!0,checkedChildren:`ON`})}function o(){return(0,i.jsx)(n,{"aria-label":`Studio`,unCheckedChildren:`OFF`})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsx)(n,{"aria-label":`Studio`,onChange:e=>t(e.target.checked),checked:e})}function c(){return(0,i.jsx)(n,{"aria-label":`Studio`,defaultChecked:!0})}function l(){return(0,i.jsx)(n,{"aria-label":`Studio`,disabled:!0})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{"aria-label":`Studio`,onChange:e=>t(String(e.target.checked))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var d=[{prop:`checkedChildren`,Demo:a,code:`import { Switch } from 'atelier-ui/switch';

export default function CheckedChildrenExample() {
  return <Switch aria-label="Studio" defaultChecked checkedChildren="ON" />;
}`},{prop:`unCheckedChildren`,Demo:o,code:`import { Switch } from 'atelier-ui/switch';

export default function UnCheckedChildrenExample() {
  return <Switch aria-label="Studio" unCheckedChildren="OFF" />;
}`},{prop:`checked`,Demo:s,code:`import { useState } from 'react';
import { Switch } from 'atelier-ui/switch';

export default function CheckedExample() {
  const [value, setValue] = useState(true);
  return <Switch aria-label="Studio" onChange={(event) => setValue(event.target.checked)} checked={value} />;
}`},{prop:`defaultChecked`,Demo:c,code:`import { Switch } from 'atelier-ui/switch';

export default function DefaultCheckedExample() {
  return <Switch aria-label="Studio" defaultChecked />;
}`},{prop:`disabled`,Demo:l,code:`import { Switch } from 'atelier-ui/switch';

export default function DisabledExample() {
  return <Switch aria-label="Studio" disabled />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { Switch } from 'atelier-ui/switch';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Switch aria-label="Studio" onChange={(event) => setResult(String(event.target.checked))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{d as default};