import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{w as r}from"./index-Xcosv4wj.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){return(0,a.jsx)(r,{color:`#27816a`,children:`Aurora Studio`})}function c(){return(0,a.jsx)(r,{duration:3,children:`Aurora Studio`})}function l(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`paused`}),(0,a.jsx)(r,{paused:e,children:`Aurora Studio`})]})}function u(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,a.jsx)(r,{className:`studio-accent`,children:`Aurora Studio`})]})}var d=[{prop:`children`,Demo:o,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function ChildrenExample() {
  return (
    <BorderBeam>
      <strong>Aurora Studio</strong>
    </BorderBeam>
  );
}`},{prop:`color`,Demo:s,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function ColorExample() {
  return <BorderBeam color="#27816a">Aurora Studio</BorderBeam>;
}`},{prop:`duration`,Demo:c,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function DurationExample() {
  return <BorderBeam duration={3}>Aurora Studio</BorderBeam>;
}`},{prop:`paused`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { BorderBeam } from 'atelier-ui/border-beam';

export default function PausedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        paused
      </Checkbox>
      <BorderBeam paused={enabled}>Aurora Studio</BorderBeam>
    </>
  );
}`},{prop:`className`,Demo:u,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <BorderBeam className="studio-accent">Aurora Studio</BorderBeam>
    </>
  );
}`}];export{d as default};