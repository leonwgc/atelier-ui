import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{v as r}from"./index-DklxuPHj.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){let e=[`right`,`left`,`up`,`down`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>o(Number(e))}),(0,a.jsx)(r,{direction:e[t],children:`Aurora Studio`})]})}function c(){return(0,a.jsx)(r,{distance:60,children:`Aurora Studio`})}function l(){return(0,a.jsx)(r,{delay:700,children:`Aurora Studio`})}function u(){return(0,a.jsx)(r,{duration:900,children:`Aurora Studio`})}var d=[{prop:`children`,Demo:o,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function ChildrenExample() {
  return (
    <SlideIn>
      <strong>Aurora Studio</strong>
    </SlideIn>
  );
}`},{prop:`direction`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { SlideIn } from 'atelier-ui/slide-in';

export default function DirectionExample() {
  const choices = ['right', 'left', 'up', 'down'] as const;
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
      <SlideIn direction={choices[choice]}>Aurora Studio</SlideIn>
    </>
  );
}`},{prop:`distance`,Demo:c,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function DistanceExample() {
  return <SlideIn distance={60}>Aurora Studio</SlideIn>;
}`},{prop:`delay`,Demo:l,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function DelayExample() {
  return <SlideIn delay={700}>Aurora Studio</SlideIn>;
}`},{prop:`duration`,Demo:u,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function DurationExample() {
  return <SlideIn duration={900}>Aurora Studio</SlideIn>;
}`}];export{d as default};