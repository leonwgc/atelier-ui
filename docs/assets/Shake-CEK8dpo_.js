import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{d as r}from"./index-Xcosv4wj.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Play / stop`}),(0,a.jsx)(r,{active:e,children:`Aurora Studio`})]})}function c(){return(0,a.jsx)(r,{duration:900,children:`Aurora Studio`})}var l=[{prop:`children`,Demo:o,code:`import { Shake } from 'atelier-ui/shake';

export default function ChildrenExample() {
  return (
    <Shake>
      <strong>Aurora Studio</strong>
    </Shake>
  );
}`},{prop:`active`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Shake } from 'atelier-ui/shake';

export default function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </Button>
      <Shake active={playing}>Aurora Studio</Shake>
    </>
  );
}`},{prop:`duration`,Demo:c,code:`import { Shake } from 'atelier-ui/shake';

export default function DurationExample() {
  return <Shake duration={900}>Aurora Studio</Shake>;
}`}];export{l as default};