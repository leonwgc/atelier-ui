import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{Ft as r}from"./index-Xcosv4wj.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{"aria-label":`Studio`,defaultChecked:!0,checkedChildren:`ON`})}function s(){return(0,a.jsx)(r,{"aria-label":`Studio`,unCheckedChildren:`OFF`})}function c(){let[e,t]=(0,i.useState)(!0);return(0,a.jsx)(r,{"aria-label":`Studio`,onChange:e=>t(e.target.checked),checked:e})}function l(){return(0,a.jsx)(r,{"aria-label":`Studio`,defaultChecked:!0})}function u(){return(0,a.jsx)(r,{"aria-label":`Studio`,disabled:!0})}function d(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{"aria-label":`Studio`,onChange:e=>t(String(e.target.checked))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`Saving preferences`}),(0,a.jsx)(r,{"aria-label":`Product updates`,defaultChecked:!0,loading:e})]})}var p=[{prop:`checkedChildren`,Demo:o,code:`import { Switch } from 'atelier-ui/switch';

export default function CheckedChildrenExample() {
  return <Switch aria-label="Studio" defaultChecked checkedChildren="ON" />;
}`},{prop:`unCheckedChildren`,Demo:s,code:`import { Switch } from 'atelier-ui/switch';

export default function UnCheckedChildrenExample() {
  return <Switch aria-label="Studio" unCheckedChildren="OFF" />;
}`},{prop:`checked`,Demo:c,code:`import { useState } from 'react';
import { Switch } from 'atelier-ui/switch';

export default function CheckedExample() {
  const [value, setValue] = useState(true);
  return <Switch aria-label="Studio" onChange={(event) => setValue(event.target.checked)} checked={value} />;
}`},{prop:`defaultChecked`,Demo:l,code:`import { Switch } from 'atelier-ui/switch';

export default function DefaultCheckedExample() {
  return <Switch aria-label="Studio" defaultChecked />;
}`},{prop:`disabled`,Demo:u,code:`import { Switch } from 'atelier-ui/switch';

export default function DisabledExample() {
  return <Switch aria-label="Studio" disabled />;
}`},{prop:`onChange`,Demo:d,code:`import { useState } from 'react';
import { Switch } from 'atelier-ui/switch';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Switch aria-label="Studio" onChange={(event) => setResult(String(event.target.checked))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`loading`,Demo:f,code:`import { Checkbox } from 'atelier-ui/checkbox';
import { useState } from 'react';
import { Switch } from 'atelier-ui/switch';

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return <>
    <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>Saving preferences</Checkbox>
    <Switch aria-label="Product updates" defaultChecked loading={enabled} />
  </>;
}`}];export{p as default};