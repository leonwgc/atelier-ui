import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{a as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Play / stop`}),(0,i.jsx)(n,{active:e,children:`★`})]})}function s(){return(0,i.jsx)(n,{count:64,children:`★`})}function c(){return(0,i.jsx)(n,{duration:900,children:`★`})}function l(){return(0,i.jsx)(n,{colors:[`#685cf6`,`#27816a`],children:`★`})}var u=[{prop:`children`,Demo:a,code:`import { Confetti } from 'atelier-ui/confetti';

export default function ChildrenExample() {
  return (
    <Confetti>
      <strong>Aurora Studio</strong>
    </Confetti>
  );
}`},{prop:`active`,Demo:o,code:`import { useState } from 'react';
import { Confetti } from 'atelier-ui/confetti';

export default function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </button>
      <Confetti active={playing}>★</Confetti>
    </>
  );
}`},{prop:`count`,Demo:s,code:`import { Confetti } from 'atelier-ui/confetti';

export default function CountExample() {
  return <Confetti count={64}>★</Confetti>;
}`},{prop:`duration`,Demo:c,code:`import { Confetti } from 'atelier-ui/confetti';

export default function DurationExample() {
  return <Confetti duration={900}>★</Confetti>;
}`},{prop:`colors`,Demo:l,code:`import { Confetti } from 'atelier-ui/confetti';

export default function ColorsExample() {
  return <Confetti colors={['#685cf6', '#27816a']}>★</Confetti>;
}`}];export{u as default};