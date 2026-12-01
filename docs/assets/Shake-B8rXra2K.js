import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{d as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Play / stop`}),(0,i.jsx)(n,{active:e,children:`Aurora Studio`})]})}function s(){return(0,i.jsx)(n,{duration:900,children:`Aurora Studio`})}var c=[{prop:`children`,Demo:a,code:`import { Shake } from 'atelier-ui/shake';

export default function ChildrenExample() {
  return (
    <Shake>
      <strong>Aurora Studio</strong>
    </Shake>
  );
}`},{prop:`active`,Demo:o,code:`import { useState } from 'react';
import { Shake } from 'atelier-ui/shake';

export default function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </button>
      <Shake active={playing}>Aurora Studio</Shake>
    </>
  );
}`},{prop:`duration`,Demo:s,code:`import { Shake } from 'atelier-ui/shake';

export default function DurationExample() {
  return <Shake duration={900}>Aurora Studio</Shake>;
}`}];export{c as default};