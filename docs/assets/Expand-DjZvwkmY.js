import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{m as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,i.jsx)(n,{open:e,children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})]})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,i.jsx)(n,{open:e,children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,i.jsx)(n,{open:e,duration:900,children:`Aurora Studio`})]})}var c=[{prop:`children`,Demo:a,code:`import { useState } from 'react';
import { Expand } from 'atelier-ui/expand';

export default function ChildrenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <Expand open={shown}>
        <strong>Aurora Studio</strong>
      </Expand>
    </>
  );
}`},{prop:`open`,Demo:o,code:`import { useState } from 'react';
import { Expand } from 'atelier-ui/expand';

export default function OpenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <Expand open={shown}>Aurora Studio</Expand>
    </>
  );
}`},{prop:`duration`,Demo:s,code:`import { useState } from 'react';
import { Expand } from 'atelier-ui/expand';

export default function DurationExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <Expand open={shown} duration={900}>
        Aurora Studio
      </Expand>
    </>
  );
}`}];export{c as default};