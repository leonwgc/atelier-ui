import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{_ as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){return(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})}),(0,o.jsx)(`div`,{style:{height:160}})]})}function c(){let e=[`right`,`left`,`up`,`down`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{direction:e[t],children:`Aurora Studio`}),(0,o.jsx)(`div`,{style:{height:160}})]})]})}function l(){return(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{distance:60,children:`Aurora Studio`}),(0,o.jsx)(`div`,{style:{height:160}})]})}function u(){return(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{delay:700,children:`Aurora Studio`}),(0,o.jsx)(`div`,{style:{height:160}})]})}function d(){return(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{duration:900,children:`Aurora Studio`}),(0,o.jsx)(`div`,{style:{height:160}})]})}function f(){return(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{threshold:.8,children:`Aurora Studio`}),(0,o.jsx)(`div`,{style:{height:160}})]})}function p(){return(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{rootMargin:`-30px`,children:`Aurora Studio`}),(0,o.jsx)(`div`,{style:{height:160}})]})}function m(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`once`}),(0,o.jsxs)(`div`,{style:{height:140,overflowY:`auto`},children:[(0,o.jsx)(`div`,{style:{height:160},children:`↓`}),(0,o.jsx)(i,{once:e,children:`Aurora Studio`}),(0,o.jsx)(`div`,{style:{height:160}})]})]})}var h=[{prop:`children`,Demo:s,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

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
}`},{prop:`direction`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function DirectionExample() {
  const choices = ['right', 'left', 'up', 'down'] as const;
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
      <div style={{ height: 140, overflowY: 'auto' }}>
        <div style={{ height: 160 }}>↓</div>
        <ScrollReveal direction={choices[choice]}>Aurora Studio</ScrollReveal>
        <div style={{ height: 160 }} />
      </div>
    </>
  );
}`},{prop:`distance`,Demo:l,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function DistanceExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal distance={60}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`delay`,Demo:u,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function DelayExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal delay={700}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`duration`,Demo:d,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function DurationExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal duration={900}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`threshold`,Demo:f,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function ThresholdExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal threshold={0.8}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`rootMargin`,Demo:p,code:`import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function RootMarginExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal rootMargin="-30px">Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}`},{prop:`once`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { ScrollReveal } from 'atelier-ui/scroll-reveal';

export default function OnceExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        once
      </Checkbox>
      <div style={{ height: 140, overflowY: 'auto' }}>
        <div style={{ height: 160 }}>↓</div>
        <ScrollReveal once={enabled}>Aurora Studio</ScrollReveal>
        <div style={{ height: 160 }} />
      </div>
    </>
  );
}`}];export{h as default};