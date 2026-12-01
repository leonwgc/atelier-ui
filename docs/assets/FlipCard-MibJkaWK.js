import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{o as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,i.jsx)(n,{front:(0,i.jsx)(`strong`,{children:`Aurora`}),back:`Orion`,flipped:e})]})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,i.jsx)(n,{front:`Aurora`,back:(0,i.jsx)(`strong`,{children:`Orion`}),flipped:e})]})}function s(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,i.jsx)(n,{front:`Aurora`,back:`Orion`,flipped:e})]})}function c(){let[e,t]=(0,r.useState)(!0),a=[`vertical`,`horizontal`],[o,s]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:o,onChange:e=>s(Number(e.target.value)),children:a.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{front:`Aurora`,back:`Orion`,flipped:e,direction:a[o]})]})}var l=[{prop:`front`,Demo:a,code:`import { useState } from 'react';
import { FlipCard } from 'atelier-ui/flip-card';

export default function FrontExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <FlipCard front={<strong>Aurora</strong>} back="Orion" flipped={shown} />
    </>
  );
}`},{prop:`back`,Demo:o,code:`import { useState } from 'react';
import { FlipCard } from 'atelier-ui/flip-card';

export default function BackExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <FlipCard front="Aurora" back={<strong>Orion</strong>} flipped={shown} />
    </>
  );
}`},{prop:`flipped`,Demo:s,code:`import { useState } from 'react';
import { FlipCard } from 'atelier-ui/flip-card';

export default function FlippedExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <FlipCard front="Aurora" back="Orion" flipped={shown} />
    </>
  );
}`},{prop:`direction`,Demo:c,code:`import { useState } from 'react';
import { FlipCard } from 'atelier-ui/flip-card';

export default function DirectionExample() {
  const [shown, setShown] = useState(true);
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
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
      <FlipCard front="Aurora" back="Orion" flipped={shown} direction={choices[choice]} />
    </>
  );
}`}];export{l as default};