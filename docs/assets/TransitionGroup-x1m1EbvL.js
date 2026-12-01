import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{n,t as r}from"./index-SovvIJ42.js";var i=e(),a=t();function o(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle Orion`}),(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{children:`Aurora`},`aurora`),e&&(0,a.jsx)(r,{animation:`slide-up`,children:`Orion`},`orion`)]})]})}function s(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,a.jsx)(n,{className:`studio-accent`,children:(0,a.jsx)(r,{appear:!0,children:`Aurora`},`aurora`)})]})}var c=[{prop:`children`,Demo:o,code:`import { useState } from 'react';
import { TransitionGroup } from 'atelier-ui/transition-group';
import { Transition } from 'atelier-ui/transition';

export default function ChildrenExample() {
  const [showOrion, setShowOrion] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShowOrion((value) => !value)}>
        Toggle Orion
      </button>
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
}`},{prop:`className`,Demo:s,code:`import { TransitionGroup } from 'atelier-ui/transition-group';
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
}`}];export{c as default};