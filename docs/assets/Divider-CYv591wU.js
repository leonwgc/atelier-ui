import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Wt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=[`vertical`,`horizontal`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`orientation`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsxs)(`div`,{children:[`Aurora `,(0,i.jsx)(n,{orientation:e[t],children:`Studio`}),` Orion`]})]})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`dashed`]}),(0,i.jsx)(n,{dashed:e,children:`Studio`})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`plain`]}),(0,i.jsx)(n,{plain:e,children:`Studio`})]})}function c(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}var l=[{prop:`orientation`,Demo:a,code:`import { useState } from 'react';
import { Divider } from 'atelier-ui/divider';

export default function OrientationExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        orientation{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <div>
        Aurora <Divider orientation={choices[choice]}>Studio</Divider> Orion
      </div>
    </>
  );
}`},{prop:`dashed`,Demo:o,code:`import { useState } from 'react';
import { Divider } from 'atelier-ui/divider';

export default function DashedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        dashed
      </label>
      <Divider dashed={enabled}>Studio</Divider>
    </>
  );
}`},{prop:`plain`,Demo:s,code:`import { useState } from 'react';
import { Divider } from 'atelier-ui/divider';

export default function PlainExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        plain
      </label>
      <Divider plain={enabled}>Studio</Divider>
    </>
  );
}`},{prop:`children`,Demo:c,code:`import { Divider } from 'atelier-ui/divider';

export default function ChildrenExample() {
  return (
    <Divider>
      <strong>Aurora Studio</strong>
    </Divider>
  );
}`}];export{l as default};