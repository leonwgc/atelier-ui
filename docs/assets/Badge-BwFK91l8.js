import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{Ot as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){return(0,o.jsx)(i,{count:7,children:`Inbox`})}function c(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`dot`}),(0,o.jsx)(i,{count:8,dot:e,children:`Inbox`})]})}function l(){return(0,o.jsx)(i,{count:18,overflowCount:9,children:`Inbox`})}function u(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`showZero`}),(0,o.jsx)(i,{count:0,showZero:e,children:`Inbox`})]})}function d(){let e=[`processing`,`error`,`warning`,`success`,`default`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{count:8,status:e[t],children:`Inbox`})]})}function f(){return(0,o.jsx)(i,{count:8,status:`processing`,text:`In review`,children:`Inbox`})}function p(){return(0,o.jsx)(i,{count:8,children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}var m=[{prop:`count`,Demo:s,code:`import { Badge } from 'atelier-ui/badge';

export default function CountExample() {
  return <Badge count={7}>Inbox</Badge>;
}`},{prop:`dot`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Badge } from 'atelier-ui/badge';

export default function DotExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>dot</Checkbox>
      <Badge count={8} dot={enabled}>
        Inbox
      </Badge>
    </>
  );
}`},{prop:`overflowCount`,Demo:l,code:`import { Badge } from 'atelier-ui/badge';

export default function OverflowCountExample() {
  return (
    <Badge count={18} overflowCount={9}>
      Inbox
    </Badge>
  );
}`},{prop:`showZero`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Badge } from 'atelier-ui/badge';

export default function ShowZeroExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showZero
      </Checkbox>
      <Badge count={0} showZero={enabled}>
        Inbox
      </Badge>
    </>
  );
}`},{prop:`status`,Demo:d,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Badge } from 'atelier-ui/badge';

export default function StatusExample() {
  const choices = ['processing', 'error', 'warning', 'success', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Badge count={8} status={choices[choice]}>
        Inbox
      </Badge>
    </>
  );
}`},{prop:`text`,Demo:f,code:`import { Badge } from 'atelier-ui/badge';

export default function TextExample() {
  return (
    <Badge count={8} status="processing" text="In review">
      Inbox
    </Badge>
  );
}`},{prop:`children`,Demo:p,code:`import { Badge } from 'atelier-ui/badge';

export default function ChildrenExample() {
  return (
    <Badge count={8}>
      <strong>Aurora Studio</strong>
    </Badge>
  );
}`}];export{m as default};