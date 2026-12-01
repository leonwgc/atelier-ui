import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{n as r,t as i}from"./index-Xcosv4wj.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle Orion`}),(0,o.jsxs)(r,{children:[(0,o.jsx)(i,{children:`Aurora`},`aurora`),e&&(0,o.jsx)(i,{animation:`slide-up`,children:`Orion`},`orion`)]})]})}function c(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsx)(r,{className:`studio-accent`,children:(0,o.jsx)(i,{appear:!0,children:`Aurora`},`aurora`)})]})}var l=[{prop:`children`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { TransitionGroup } from 'atelier-ui/transition-group';
import { Transition } from 'atelier-ui/transition';

export default function ChildrenExample() {
  const [showOrion, setShowOrion] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShowOrion((value) => !value)}>
        Toggle Orion
      </Button>
      <TransitionGroup>
        <Transition key="aurora">Aurora</Transition>
        {showOrion && (
          <Transition key="orion" animation="slide-up">
            Orion
          </Transition>
        )}
      </TransitionGroup>
    </>
  );
}`},{prop:`className`,Demo:c,code:`import { TransitionGroup } from 'atelier-ui/transition-group';
import { Transition } from 'atelier-ui/transition';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <TransitionGroup className="studio-accent">
        <Transition key="aurora" appear>
          Aurora
        </Transition>
      </TransitionGroup>
    </>
  );
}`}];export{l as default};