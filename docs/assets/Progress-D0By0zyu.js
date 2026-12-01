import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Vt as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{percent:82})}function o(){let e=[`success`,`normal`,`active`,`exception`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{percent:65,status:e[t]})]})}function s(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showInfo`]}),(0,i.jsx)(n,{percent:65,showInfo:e})]})}function c(){return(0,i.jsx)(n,{percent:65,strokeColor:`#27816a`})}function l(){return(0,i.jsx)(n,{percent:65,label:`Build progress`})}var u=[{prop:`percent`,Demo:a,code:`import { Progress } from 'atelier-ui/progress';

export default function PercentExample() {
  return <Progress percent={82} />;
}`},{prop:`status`,Demo:o,code:`import { useState } from 'react';
import { Progress } from 'atelier-ui/progress';

export default function StatusExample() {
  const choices = ['success', 'normal', 'active', 'exception'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Progress percent={65} status={choices[choice]} />
    </>
  );
}`},{prop:`showInfo`,Demo:s,code:`import { useState } from 'react';
import { Progress } from 'atelier-ui/progress';

export default function ShowInfoExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showInfo
      </label>
      <Progress percent={65} showInfo={enabled} />
    </>
  );
}`},{prop:`strokeColor`,Demo:c,code:`import { Progress } from 'atelier-ui/progress';

export default function StrokeColorExample() {
  return <Progress percent={65} strokeColor="#27816a" />;
}`},{prop:`label`,Demo:l,code:`import { Progress } from 'atelier-ui/progress';

export default function LabelExample() {
  return <Progress percent={65} label="Build progress" />;
}`}];export{u as default};