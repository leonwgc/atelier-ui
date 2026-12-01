import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{C as r,Rt as i}from"./index-Xcosv4wj.js";var a=e(),o=t();function s(){return(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}function c(){return(0,o.jsxs)(r,{duration:6,children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})}function l(){let e=[`right`,`left`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsxs)(r,{direction:e[t],children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})]})}function u(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`pauseOnHover`}),(0,o.jsxs)(r,{pauseOnHover:e,children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})]})}function d(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`gradient`}),(0,o.jsxs)(r,{gradient:e,children:[(0,o.jsx)(`span`,{children:`Aurora`}),(0,o.jsx)(`span`,{children:`Orion`}),(0,o.jsx)(`span`,{children:`Vega`})]})]})}var f=[{prop:`children`,Demo:s,code:`import { Marquee } from 'atelier-ui/marquee';

export default function ChildrenExample() {
  return (
    <Marquee>
      <strong>Aurora Studio</strong>
    </Marquee>
  );
}`},{prop:`duration`,Demo:c,code:`import { Marquee } from 'atelier-ui/marquee';

export default function DurationExample() {
  return (
    <Marquee duration={6}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Marquee>
  );
}`},{prop:`direction`,Demo:l,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Marquee } from 'atelier-ui/marquee';

export default function DirectionExample() {
  const choices = ['right', 'left'] as const;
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
      <Marquee direction={choices[choice]}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}`},{prop:`pauseOnHover`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Marquee } from 'atelier-ui/marquee';

export default function PauseOnHoverExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        pauseOnHover
      </Checkbox>
      <Marquee pauseOnHover={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}`},{prop:`gradient`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Marquee } from 'atelier-ui/marquee';

export default function GradientExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        gradient
      </Checkbox>
      <Marquee gradient={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}`}];export{f as default};