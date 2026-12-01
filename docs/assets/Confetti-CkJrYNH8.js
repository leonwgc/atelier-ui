import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{a as r}from"./index-Xcosv4wj.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Play / stop`}),(0,a.jsx)(r,{active:e,children:`★`})]})}function c(){return(0,a.jsx)(r,{count:64,children:`★`})}function l(){return(0,a.jsx)(r,{duration:900,children:`★`})}function u(){return(0,a.jsx)(r,{colors:[`#685cf6`,`#27816a`],children:`★`})}var d=[{prop:`children`,Demo:o,code:`import { Confetti } from 'atelier-ui/confetti';

export default function ChildrenExample() {
  return (
    <Confetti>
      <strong>Aurora Studio</strong>
    </Confetti>
  );
}`},{prop:`active`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Confetti } from 'atelier-ui/confetti';

export default function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </Button>
      <Confetti active={playing}>★</Confetti>
    </>
  );
}`},{prop:`count`,Demo:c,code:`import { Confetti } from 'atelier-ui/confetti';

export default function CountExample() {
  return <Confetti count={64}>★</Confetti>;
}`},{prop:`duration`,Demo:l,code:`import { Confetti } from 'atelier-ui/confetti';

export default function DurationExample() {
  return <Confetti duration={900}>★</Confetti>;
}`},{prop:`colors`,Demo:u,code:`import { Confetti } from 'atelier-ui/confetti';

export default function ColorsExample() {
  return <Confetti colors={['#685cf6', '#27816a']}>★</Confetti>;
}`}];export{d as default};