import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{zt as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`spinning`]}),(0,i.jsx)(n,{spinning:e,children:`Aurora Studio`})]})}function o(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{size:e[t],children:`Aurora Studio`})]})}function s(){return(0,i.jsx)(n,{tip:`Loading projects…`,children:`Aurora Studio`})}function c(){return(0,i.jsx)(n,{children:(0,i.jsx)(`p`,{children:`Loading workspace…`})})}var l=[{prop:`spinning`,Demo:a,code:`import { useState } from 'react';
import { Spin } from 'atelier-ui/spin';

export default function SpinningExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        spinning
      </label>
      <Spin spinning={enabled}>Aurora Studio</Spin>
    </>
  );
}`},{prop:`size`,Demo:o,code:`import { useState } from 'react';
import { Spin } from 'atelier-ui/spin';

export default function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Spin size={choices[choice]}>Aurora Studio</Spin>
    </>
  );
}`},{prop:`tip`,Demo:s,code:`import { Spin } from 'atelier-ui/spin';

export default function TipExample() {
  return <Spin tip="Loading projects…">Aurora Studio</Spin>;
}`},{prop:`children`,Demo:c,code:`import { Spin } from 'atelier-ui/spin';

export default function ChildrenExample() {
  return (
    <Spin>
      <p>Loading workspace…</p>
    </Spin>
  );
}`}];export{l as default};