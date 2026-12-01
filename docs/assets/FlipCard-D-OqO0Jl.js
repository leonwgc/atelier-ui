import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{o as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,o.jsx)(i,{front:(0,o.jsx)(`strong`,{children:`Aurora`}),back:`Orion`,flipped:e})]})}function c(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,o.jsx)(i,{front:`Aurora`,back:(0,o.jsx)(`strong`,{children:`Orion`}),flipped:e})]})}function l(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,o.jsx)(i,{front:`Aurora`,back:`Orion`,flipped:e})]})}function u(){let[e,t]=(0,a.useState)(!0),s=[`vertical`,`horizontal`],[c,l]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,o.jsx)(r,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:s.map((e,t)=>({label:String(e),value:String(t)})),value:String(c),onChange:e=>l(Number(e))}),(0,o.jsx)(i,{front:`Aurora`,back:`Orion`,flipped:e,direction:s[c]})]})}var d=[{prop:`front`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { FlipCard } from 'atelier-ui/flip-card';

export default function FrontExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <FlipCard front={<strong>Aurora</strong>} back="Orion" flipped={shown} />
    </>
  );
}`},{prop:`back`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { FlipCard } from 'atelier-ui/flip-card';

export default function BackExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <FlipCard front="Aurora" back={<strong>Orion</strong>} flipped={shown} />
    </>
  );
}`},{prop:`flipped`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { FlipCard } from 'atelier-ui/flip-card';

export default function FlippedExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <FlipCard front="Aurora" back="Orion" flipped={shown} />
    </>
  );
}`},{prop:`direction`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { FlipCard } from 'atelier-ui/flip-card';

export default function DirectionExample() {
  const [shown, setShown] = useState(true);
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FlipCard front="Aurora" back="Orion" flipped={shown} direction={choices[choice]} />
    </>
  );
}`}];export{d as default};