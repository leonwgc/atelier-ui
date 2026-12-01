import{t as e}from"./jsx-runtime-By92Zj0g.js";import{h as t}from"./index-SovvIJ42.js";var n=e();function r(){return(0,n.jsxs)(t,{children:[(0,n.jsx)(`strong`,{children:`Aurora`}),(0,n.jsx)(`span`,{children:`Orion`}),(0,n.jsx)(`span`,{children:`Vega`})]})}function i(){return(0,n.jsxs)(t,{staggerDelay:250,children:[(0,n.jsx)(`span`,{children:`Aurora`}),(0,n.jsx)(`span`,{children:`Orion`}),(0,n.jsx)(`span`,{children:`Vega`})]})}function a(){return(0,n.jsxs)(t,{duration:900,children:[(0,n.jsx)(`span`,{children:`Aurora`}),(0,n.jsx)(`span`,{children:`Orion`}),(0,n.jsx)(`span`,{children:`Vega`})]})}function o(){return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,n.jsxs)(t,{itemClassName:`studio-accent`,children:[(0,n.jsx)(`span`,{children:`Aurora`}),(0,n.jsx)(`span`,{children:`Orion`}),(0,n.jsx)(`span`,{children:`Vega`})]})]})}var s=[{prop:`children`,Demo:r,code:`import { Stagger } from 'atelier-ui/stagger';

export default function ChildrenExample() {
  return (
    <Stagger>
      <strong>Aurora</strong>
      <span>Orion</span>
      <span>Vega</span>
    </Stagger>
  );
}`},{prop:`staggerDelay`,Demo:i,code:`import { Stagger } from 'atelier-ui/stagger';

export default function StaggerDelayExample() {
  return (
    <Stagger staggerDelay={250}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Stagger>
  );
}`},{prop:`duration`,Demo:a,code:`import { Stagger } from 'atelier-ui/stagger';

export default function DurationExample() {
  return (
    <Stagger duration={900}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Stagger>
  );
}`},{prop:`itemClassName`,Demo:o,code:`import { Stagger } from 'atelier-ui/stagger';

export default function ItemClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Stagger itemClassName="studio-accent">
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Stagger>
    </>
  );
}`}];export{s as default};