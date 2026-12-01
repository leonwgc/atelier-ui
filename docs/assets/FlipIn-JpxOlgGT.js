import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{s as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){let e=[`x`,`y`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>o(Number(e))}),(0,a.jsx)(r,{direction:e[t],children:`Aurora Studio`})]})}function c(){return(0,a.jsx)(r,{delay:700,children:`Aurora Studio`})}function l(){return(0,a.jsx)(r,{duration:900,children:`Aurora Studio`})}var u=[{prop:`children`,Demo:o,code:`import { FlipIn } from 'atelier-ui/flip-in';

export default function ChildrenExample() {
  return (
    <FlipIn>
      <strong>Aurora Studio</strong>
    </FlipIn>
  );
}`},{prop:`direction`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { FlipIn } from 'atelier-ui/flip-in';

export default function DirectionExample() {
  const choices = ['x', 'y'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FlipIn direction={choices[choice]}>Aurora Studio</FlipIn>
    </>
  );
}`},{prop:`delay`,Demo:c,code:`import { FlipIn } from 'atelier-ui/flip-in';

export default function DelayExample() {
  return <FlipIn delay={700}>Aurora Studio</FlipIn>;
}`},{prop:`duration`,Demo:l,code:`import { FlipIn } from 'atelier-ui/flip-in';

export default function DurationExample() {
  return <FlipIn duration={900}>Aurora Studio</FlipIn>;
}`}];export{u as default};