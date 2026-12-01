import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{C as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){return(0,i.jsxs)(n,{duration:6,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})}function s(){let e=[`right`,`left`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsxs)(n,{direction:e[t],children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})]})}function c(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`pauseOnHover`]}),(0,i.jsxs)(n,{pauseOnHover:e,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})]})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`gradient`]}),(0,i.jsxs)(n,{gradient:e,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})]})}var u=[{prop:`children`,Demo:a,code:`import { Marquee } from 'atelier-ui/marquee';

export default function ChildrenExample() {
  return (
    <Marquee>
      <strong>Aurora Studio</strong>
    </Marquee>
  );
}`},{prop:`duration`,Demo:o,code:`import { Marquee } from 'atelier-ui/marquee';

export default function DurationExample() {
  return (
    <Marquee duration={6}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Marquee>
  );
}`},{prop:`direction`,Demo:s,code:`import { useState } from 'react';
import { Marquee } from 'atelier-ui/marquee';

export default function DirectionExample() {
  const choices = ['right', 'left'] as const;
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
      <Marquee direction={choices[choice]}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}`},{prop:`pauseOnHover`,Demo:c,code:`import { useState } from 'react';
import { Marquee } from 'atelier-ui/marquee';

export default function PauseOnHoverExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        pauseOnHover
      </label>
      <Marquee pauseOnHover={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}`},{prop:`gradient`,Demo:l,code:`import { useState } from 'react';
import { Marquee } from 'atelier-ui/marquee';

export default function GradientExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        gradient
      </label>
      <Marquee gradient={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}`}];export{u as default};