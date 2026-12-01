import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{u as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Play / stop`}),(0,a.jsx)(r,{active:e,children:`Aurora Studio`})]})}function c(){return(0,a.jsx)(r,{duration:900,children:`Aurora Studio`})}var l=[{prop:`children`,Demo:o,code:`import { Wobble } from 'atelier-ui/wobble';

export default function ChildrenExample() {
  return (
    <Wobble>
      <strong>Aurora Studio</strong>
    </Wobble>
  );
}`},{prop:`active`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Wobble } from 'atelier-ui/wobble';

export default function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </Button>
      <Wobble active={playing}>Aurora Studio</Wobble>
    </>
  );
}`},{prop:`duration`,Demo:c,code:`import { Wobble } from 'atelier-ui/wobble';

export default function DurationExample() {
  return <Wobble duration={900}>Aurora Studio</Wobble>;
}`}];export{l as default};