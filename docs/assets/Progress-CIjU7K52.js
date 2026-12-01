import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{Vt as r,nn as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){return(0,o.jsx)(r,{percent:82})}function c(){let e=[`success`,`normal`,`active`,`exception`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(r,{percent:65,status:e[t]})]})}function l(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showInfo`}),(0,o.jsx)(r,{percent:65,showInfo:e})]})}function u(){return(0,o.jsx)(r,{percent:65,strokeColor:`#27816a`})}function d(){return(0,o.jsx)(r,{percent:65,label:`Build progress`})}var f=[{prop:`percent`,Demo:s,code:`import { Progress } from 'atelier-ui/progress';

export default function PercentExample() {
  return <Progress percent={82} />;
}`},{prop:`status`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Progress } from 'atelier-ui/progress';

export default function StatusExample() {
  const choices = ['success', 'normal', 'active', 'exception'] as const;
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
      <Progress percent={65} status={choices[choice]} />
    </>
  );
}`},{prop:`showInfo`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Progress } from 'atelier-ui/progress';

export default function ShowInfoExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showInfo
      </Checkbox>
      <Progress percent={65} showInfo={enabled} />
    </>
  );
}`},{prop:`strokeColor`,Demo:u,code:`import { Progress } from 'atelier-ui/progress';

export default function StrokeColorExample() {
  return <Progress percent={65} strokeColor="#27816a" />;
}`},{prop:`label`,Demo:d,code:`import { Progress } from 'atelier-ui/progress';

export default function LabelExample() {
  return <Progress percent={65} label="Build progress" />;
}`}];export{f as default};