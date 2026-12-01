import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{u as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Play / stop`}),(0,i.jsx)(n,{active:e,children:`Aurora Studio`})]})}function s(){return(0,i.jsx)(n,{duration:900,children:`Aurora Studio`})}var c=[{prop:`children`,Demo:a,code:`import { Wobble } from 'atelier-ui/wobble';

export default function ChildrenExample() {
  return (
    <Wobble>
      <strong>Aurora Studio</strong>
    </Wobble>
  );
}`},{prop:`active`,Demo:o,code:`import { useState } from 'react';
import { Wobble } from 'atelier-ui/wobble';

export default function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </button>
      <Wobble active={playing}>Aurora Studio</Wobble>
    </>
  );
}`},{prop:`duration`,Demo:s,code:`import { Wobble } from 'atelier-ui/wobble';

export default function DurationExample() {
  return <Wobble duration={900}>Aurora Studio</Wobble>;
}`}];export{c as default};