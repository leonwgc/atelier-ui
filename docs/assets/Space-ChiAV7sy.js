import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{ht as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsxs)(n,{size:24,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})}function o(){let e=[`vertical`,`horizontal`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsxs)(n,{direction:e[t],children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`wrap`]}),(0,i.jsx)(`div`,{style:{maxWidth:100},children:(0,i.jsxs)(n,{wrap:e,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})})]})}function c(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function l(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsxs)(n,{className:`studio-accent`,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})]})}var u=[{prop:`size`,Demo:a,code:`import { Space } from 'atelier-ui/space';

export default function SizeExample() {
  return (
    <Space size={24}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Space>
  );
}`},{prop:`direction`,Demo:o,code:`import { useState } from 'react';
import { Space } from 'atelier-ui/space';

export default function DirectionExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Space direction={choices[choice]}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Space>
    </>
  );
}`},{prop:`wrap`,Demo:s,code:`import { useState } from 'react';
import { Space } from 'atelier-ui/space';

export default function WrapExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        wrap
      </label>
      <div style={{ maxWidth: 100 }}>
        <Space wrap={enabled}>
          <span>Aurora</span>
          <span>Orion</span>
          <span>Vega</span>
        </Space>
      </div>
    </>
  );
}`},{prop:`children`,Demo:c,code:`import { Space } from 'atelier-ui/space';

export default function ChildrenExample() {
  return (
    <Space>
      <strong>Aurora Studio</strong>
    </Space>
  );
}`},{prop:`className`,Demo:l,code:`import { Space } from 'atelier-ui/space';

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
}`}];export{u as default};