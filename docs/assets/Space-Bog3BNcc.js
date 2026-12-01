import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{ht as r,nn as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){return(0,o.jsxs)(r,{size:24,children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})}function c(){let e=[`vertical`,`horizontal`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsxs)(r,{direction:e[t],children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})]})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`wrap`}),(0,o.jsx)(`div`,{style:{maxWidth:100},children:(0,o.jsxs)(r,{wrap:e,children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})})]})}function u(){return(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}function d(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsxs)(r,{className:`studio-accent`,children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})]})}var f=[{prop:`size`,Demo:s,code:`import { Space } from 'atelier-ui/space';

export default function SizeExample() {
  return (
    <Space size={24}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Space>
  );
}`},{prop:`direction`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Space } from 'atelier-ui/space';

export default function DirectionExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Space direction={choices[choice]}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Space>
    </>
  );
}`},{prop:`wrap`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Space } from 'atelier-ui/space';

export default function WrapExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        wrap
      </Checkbox>
      <div style={{ maxWidth: 100 }}>
        <Space wrap={enabled}>
          <span>Aurora</span>
          <span>Orion</span>
          <span>Vega</span>
        </Space>
      </div>
    </>
  );
}`},{prop:`children`,Demo:u,code:`import { Space } from 'atelier-ui/space';

export default function ChildrenExample() {
  return (
    <Space>
      <strong>Aurora Studio</strong>
    </Space>
  );
}`},{prop:`className`,Demo:d,code:`import { Space } from 'atelier-ui/space';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Space className="studio-accent">
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Space>
    </>
  );
}`}];export{f as default};