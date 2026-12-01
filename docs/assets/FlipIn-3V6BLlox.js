import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{s as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){let e=[`x`,`y`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{direction:e[t],children:`Aurora Studio`})]})}function s(){return(0,i.jsx)(n,{delay:700,children:`Aurora Studio`})}function c(){return(0,i.jsx)(n,{duration:900,children:`Aurora Studio`})}var l=[{prop:`children`,Demo:a,code:`import { FlipIn } from 'atelier-ui/flip-in';

export default function ChildrenExample() {
  return (
    <FlipIn>
      <strong>Aurora Studio</strong>
    </FlipIn>
  );
}`},{prop:`direction`,Demo:o,code:`import { useState } from 'react';
import { FlipIn } from 'atelier-ui/flip-in';

export default function DirectionExample() {
  const choices = ['x', 'y'] as const;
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
      <FlipIn direction={choices[choice]}>Aurora Studio</FlipIn>
    </>
  );
}`},{prop:`delay`,Demo:s,code:`import { FlipIn } from 'atelier-ui/flip-in';

export default function DelayExample() {
  return <FlipIn delay={700}>Aurora Studio</FlipIn>;
}`},{prop:`duration`,Demo:c,code:`import { FlipIn } from 'atelier-ui/flip-in';

export default function DurationExample() {
  return <FlipIn duration={900}>Aurora Studio</FlipIn>;
}`}];export{l as default};