import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{w as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function o(){return(0,i.jsx)(n,{color:`#27816a`,children:`Aurora Studio`})}function s(){return(0,i.jsx)(n,{duration:3,children:`Aurora Studio`})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`paused`]}),(0,i.jsx)(n,{paused:e,children:`Aurora Studio`})]})}function l(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{className:`studio-accent`,children:`Aurora Studio`})]})}var u=[{prop:`children`,Demo:a,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function ChildrenExample() {
  return (
    <BorderBeam>
      <strong>Aurora Studio</strong>
    </BorderBeam>
  );
}`},{prop:`color`,Demo:o,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function ColorExample() {
  return <BorderBeam color="#27816a">Aurora Studio</BorderBeam>;
}`},{prop:`duration`,Demo:s,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function DurationExample() {
  return <BorderBeam duration={3}>Aurora Studio</BorderBeam>;
}`},{prop:`paused`,Demo:c,code:`import { useState } from 'react';
import { BorderBeam } from 'atelier-ui/border-beam';

export default function PausedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        paused
      </label>
      <BorderBeam paused={enabled}>Aurora Studio</BorderBeam>
    </>
  );
}`},{prop:`className`,Demo:l,code:`import { BorderBeam } from 'atelier-ui/border-beam';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <BorderBeam className="studio-accent">Aurora Studio</BorderBeam>
    </>
  );
}`}];export{u as default};