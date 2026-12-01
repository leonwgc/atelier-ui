import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{x as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{words:[`Design`,`Review`,`Publish`]})}function o(){return(0,i.jsx)(n,{words:[`Aurora`,`Orion`,`Vega`],typeSpeed:180})}function s(){return(0,i.jsx)(n,{words:[`Aurora`,`Orion`,`Vega`],pauseDuration:200,deleteSpeed:120})}function c(){return(0,i.jsx)(n,{words:[`Aurora`,`Orion`,`Vega`],pauseDuration:300})}function l(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`loop`]}),(0,i.jsx)(n,{words:[`Aurora`,`Orion`,`Vega`],loop:e})]})}function u(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`cursor`]}),(0,i.jsx)(n,{words:[`Aurora`,`Orion`,`Vega`],cursor:e})]})}var d=[{prop:`words`,Demo:a,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function WordsExample() {
  return <TypingAnimation words={['Design', 'Review', 'Publish']} />;
}`},{prop:`typeSpeed`,Demo:o,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function TypeSpeedExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} typeSpeed={180} />;
}`},{prop:`deleteSpeed`,Demo:s,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function DeleteSpeedExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} pauseDuration={200} deleteSpeed={120} />;
}`},{prop:`pauseDuration`,Demo:c,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function PauseDurationExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} pauseDuration={300} />;
}`},{prop:`loop`,Demo:l,code:`import { useState } from 'react';
import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function LoopExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loop
      </label>
      <TypingAnimation words={['Aurora', 'Orion', 'Vega']} loop={enabled} />
    </>
  );
}`},{prop:`cursor`,Demo:u,code:`import { useState } from 'react';
import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function CursorExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        cursor
      </label>
      <TypingAnimation words={['Aurora', 'Orion', 'Vega']} cursor={enabled} />
    </>
  );
}`}];export{d as default};