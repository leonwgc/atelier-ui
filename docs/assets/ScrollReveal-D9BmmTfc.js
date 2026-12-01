import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{_ as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})}),(0,i.jsx)(`div`,{style:{height:160}})]})}function o(){let e=[`right`,`left`,`up`,`down`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{direction:e[t],children:`Aurora Studio`}),(0,i.jsx)(`div`,{style:{height:160}})]})]})}function s(){return(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{distance:60,children:`Aurora Studio`}),(0,i.jsx)(`div`,{style:{height:160}})]})}function c(){return(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{delay:700,children:`Aurora Studio`}),(0,i.jsx)(`div`,{style:{height:160}})]})}function l(){return(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{duration:900,children:`Aurora Studio`}),(0,i.jsx)(`div`,{style:{height:160}})]})}function u(){return(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{threshold:.8,children:`Aurora Studio`}),(0,i.jsx)(`div`,{style:{height:160}})]})}function d(){return(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{rootMargin:`-30px`,children:`Aurora Studio`}),(0,i.jsx)(`div`,{style:{height:160}})]})}function f(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`once`]}),(0,i.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,i.jsx)(`div`,{style:{height:160},children:`↓`}),(0,i.jsx)(n,{once:e,children:`Aurora Studio`}),(0,i.jsx)(`div`,{style:{height:160}})]})]})}var p=[{prop:`children`,Demo:a,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function ChildrenExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal>
        <strong>Aurora Studio</strong>
      </ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`direction`,Demo:o,code:`import { useState } from 'react';
import { ScrollReveal } from 'atelier-ui/scroll-reveal';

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
      <div style={{ height: 140, overflowY: 'auto' }}>
        <div style={{ height: 160 }}>↓</div>
        <ScrollReveal direction={choices[choice]}>Aurora Studio</ScrollReveal>
        <div style={{ height: 160 }} />
      </div>
    </>
  );
}`},{prop:`distance`,Demo:s,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function DistanceExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal distance={60}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`delay`,Demo:c,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function DelayExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal delay={700}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`duration`,Demo:l,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function DurationExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal duration={900}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`threshold`,Demo:u,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function ThresholdExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal threshold={0.8}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`rootMargin`,Demo:d,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function RootMarginExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal rootMargin="-30px">Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`once`,Demo:f,code:`import { useState } from 'react';
import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function OnceExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        once
      </label>
      <div style={{ height: 140, overflowY: 'auto' }}>
        <div style={{ height: 160 }}>↓</div>
        <ScrollReveal once={enabled}>Aurora Studio</ScrollReveal>
        <div style={{ height: 160 }} />
      </div>
    </>
  );
}`}];export{p as default};