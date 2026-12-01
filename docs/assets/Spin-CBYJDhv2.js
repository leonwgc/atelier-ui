import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{Tt as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`spinning`}),(0,o.jsx)(i,{spinning:e,children:`Aurora Studio`})]})}function c(){let e=[`lg`,`sm`,`md`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{size:e[t],children:`Aurora Studio`})]})}function l(){return(0,o.jsx)(i,{tip:`Loading projects…`,children:`Aurora Studio`})}function u(){return(0,o.jsx)(i,{children:(0,o.jsx)(`p`,{children:`Loading workspace…`})})}var d=[{prop:`spinning`,Demo:s,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Spin } from 'atelier-ui/spin';

export default function SpinningExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        spinning
      </Checkbox>
      <Spin spinning={enabled}>Aurora Studio</Spin>
    </>
  );
}`},{prop:`size`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Spin } from 'atelier-ui/spin';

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
      <Spin size={choices[choice]}>Aurora Studio</Spin>
    </>
  );
}`},{prop:`tip`,Demo:l,code:`import { Spin } from 'atelier-ui/spin';

export default function TipExample() {
  return <Spin tip="Loading projects…">Aurora Studio</Spin>;
}`},{prop:`children`,Demo:u,code:`import { Spin } from 'atelier-ui/spin';

export default function ChildrenExample() {
  return (
    <Spin>
      <p>Loading workspace…</p>
    </Spin>
  );
}`}];export{d as default};