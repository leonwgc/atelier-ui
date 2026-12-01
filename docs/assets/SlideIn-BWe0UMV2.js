import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{v as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){let e=[`right`,`left`,`up`,`down`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{direction:e[t],children:`Aurora Studio`})]})}function s(){return(0,i.jsx)(n,{distance:60,children:`Aurora Studio`})}function c(){return(0,i.jsx)(n,{delay:700,children:`Aurora Studio`})}function l(){return(0,i.jsx)(n,{duration:900,children:`Aurora Studio`})}var u=[{prop:`children`,Demo:a,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function ChildrenExample() {
  return (
    <SlideIn>
      <strong>Aurora Studio</strong>
    </SlideIn>
  );
}`},{prop:`direction`,Demo:o,code:`import { useState } from 'react';
import { SlideIn } from 'atelier-ui/slide-in';

export default function DirectionExample() {
  const choices = ['right', 'left', 'up', 'down'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <SlideIn direction={choices[choice]}>Aurora Studio</SlideIn>
    </>
  );
}`},{prop:`distance`,Demo:s,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function DistanceExample() {
  return <SlideIn distance={60}>Aurora Studio</SlideIn>;
}`},{prop:`delay`,Demo:c,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function DelayExample() {
  return <SlideIn delay={700}>Aurora Studio</SlideIn>;
}`},{prop:`duration`,Demo:l,code:`import { SlideIn } from 'atelier-ui/slide-in';

export default function DurationExample() {
  return <SlideIn duration={900}>Aurora Studio</SlideIn>;
}`}];export{u as default};