import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{m as r}from"./index-Xcosv4wj.js";var i=e(),a=t();function o(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,a.jsx)(r,{open:e,children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})]})}function s(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,a.jsx)(r,{open:e,children:`Aurora Studio`})]})}function c(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,a.jsx)(r,{open:e,duration:900,children:`Aurora Studio`})]})}var l=[{prop:`children`,Demo:o,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Expand } from 'atelier-ui/expand';

export default function ChildrenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Expand open={shown}>
        <strong>Aurora Studio</strong>
      </Expand>
    </>
  );
}`},{prop:`open`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Expand } from 'atelier-ui/expand';

export default function OpenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Expand open={shown}>Aurora Studio</Expand>
    </>
  );
}`},{prop:`duration`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Expand } from 'atelier-ui/expand';

export default function DurationExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Expand open={shown} duration={900}>
        Aurora Studio
      </Expand>
    </>
  );
}`}];export{l as default};