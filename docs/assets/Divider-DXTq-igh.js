import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{Dt as r,Rt as i}from"./index-Xcosv4wj.js";var a=e(),o=t();function s(){let e=[`vertical`,`horizontal`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{className:`prop-demo__choice`,label:`orientation`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsxs)(`div`,{children:[`Aurora `,(0,o.jsx)(r,{orientation:e[t],children:`Studio`}),` Orion`]})]})}function c(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`dashed`}),(0,o.jsx)(r,{dashed:e,children:`Studio`})]})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`plain`}),(0,o.jsx)(r,{plain:e,children:`Studio`})]})}function u(){return(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}var d=[{prop:`orientation`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Divider } from 'atelier-ui/divider';

export default function OrientationExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="orientation"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <div>
        Aurora <Divider orientation={choices[choice]}>Studio</Divider> Orion
      </div>
    </>
  );
}`},{prop:`dashed`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Divider } from 'atelier-ui/divider';

export default function DashedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        dashed
      </Checkbox>
      <Divider dashed={enabled}>Studio</Divider>
    </>
  );
}`},{prop:`plain`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Divider } from 'atelier-ui/divider';

export default function PlainExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        plain
      </Checkbox>
      <Divider plain={enabled}>Studio</Divider>
    </>
  );
}`},{prop:`children`,Demo:u,code:`import { Divider } from 'atelier-ui/divider';

export default function ChildrenExample() {
  return (
    <Divider>
      <strong>Aurora Studio</strong>
    </Divider>
  );
}`}];export{d as default};