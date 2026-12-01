import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{ln as r,nn as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){let e=[`primary`,`secondary`,`tertiary`,`danger`,`ghost`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`variant`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(r,{variant:e[t],children:`Aurora Studio`})]})}function c(){let e=[`lg`,`sm`,`md`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(r,{size:e[t],children:`Aurora Studio`})]})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`loading`}),(0,o.jsx)(r,{loading:e,children:`Aurora Studio`})]})}function u(){return(0,o.jsx)(r,{icon:(0,o.jsx)(`span`,{"aria-hidden":`true`,children:`↗`}),children:`Aurora Studio`})}function d(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`fullWidth`}),(0,o.jsx)(r,{fullWidth:e,children:`Aurora Studio`})]})}function f(){return(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}function p(){return(0,o.jsx)(r,{disabled:!0,children:`Aurora Studio`})}function m(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{onClick:()=>t(`onClick`),children:`Aurora Studio`}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var h=[{prop:`variant`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Button } from 'atelier-ui/button';

export default function VariantExample() {
  const choices = ['primary', 'secondary', 'tertiary', 'danger', 'ghost'] as const;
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
      <Button variant={choices[choice]}>Aurora Studio</Button>
    </>
  );
}`},{prop:`size`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Button } from 'atelier-ui/button';

export default function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Button size={choices[choice]}>Aurora Studio</Button>
    </>
  );
}`},{prop:`loading`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Button } from 'atelier-ui/button';

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <Button loading={enabled}>Aurora Studio</Button>
    </>
  );
}`},{prop:`icon`,Demo:u,code:`import { Button } from 'atelier-ui/button';

export default function IconExample() {
  return <Button icon={<span aria-hidden="true">↗</span>}>Aurora Studio</Button>;
}`},{prop:`fullWidth`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Button } from 'atelier-ui/button';

export default function FullWidthExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        fullWidth
      </Checkbox>
      <Button fullWidth={enabled}>Aurora Studio</Button>
    </>
  );
}`},{prop:`children`,Demo:f,code:`import { Button } from 'atelier-ui/button';

export default function ChildrenExample() {
  return (
    <Button>
      <strong>Aurora Studio</strong>
    </Button>
  );
}`},{prop:`disabled`,Demo:p,code:`import { Button } from 'atelier-ui/button';

export default function DisabledExample() {
  return <Button disabled>Aurora Studio</Button>;
}`},{prop:`onClick`,Demo:m,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';

export default function OnClickExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Button onClick={() => setResult('onClick')}>Aurora Studio</Button>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{h as default};