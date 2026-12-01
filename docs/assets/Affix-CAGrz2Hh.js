import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{st as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,i.jsx)(`p`,{children:`↓`}),(0,i.jsx)(n,{target:()=>e.current??window,offsetTop:32,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})}),(0,i.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]})}function o(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,i.jsx)(`div`,{style:{height:200},children:`↓`}),(0,i.jsx)(n,{target:()=>e.current??window,offsetBottom:16,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})}),(0,i.jsx)(`p`,{children:`Aurora Studio`})]})}function s(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,i.jsx)(`p`,{children:`↓`}),(0,i.jsx)(n,{target:()=>e.current??window,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})}),(0,i.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]})}function c(){let[e,t]=(0,r.useState)(``),a=(0,r.useRef)(null);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`div`,{ref:a,style:{height:140,overflow:`auto`},children:[(0,i.jsx)(`p`,{children:`↓`}),(0,i.jsx)(n,{target:()=>a.current??window,onChange:e=>t(JSON.stringify(e)),children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})}),(0,i.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,i.jsx)(`p`,{children:`↓`}),(0,i.jsx)(n,{target:()=>e.current??window,children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})}),(0,i.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]})}var u=[{prop:`offsetTop`,Demo:a,code:`import { useRef } from 'react';
import { Affix } from 'atelier-ui/affix';

export default function OffsetTopExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window} offsetTop={32}>
        <button type="button">Studio</button>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}`},{prop:`offsetBottom`,Demo:o,code:`import { useRef } from 'react';
import { Affix } from 'atelier-ui/affix';

export default function OffsetBottomExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <div style={{ height: 200 }}>↓</div>
      <Affix target={() => scrollBox.current ?? window} offsetBottom={16}>
        <button type="button">Studio</button>
      </Affix>
      <p>Aurora Studio</p>
    </div>
  );
}`},{prop:`target`,Demo:s,code:`import { useRef } from 'react';
import { Affix } from 'atelier-ui/affix';

export default function TargetExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window}>
        <button type="button">Studio</button>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}`},{prop:`onChange`,Demo:c,code:`import { useState, useRef } from 'react';
import { Affix } from 'atelier-ui/affix';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
        <p>↓</p>
        <Affix
          target={() => scrollBox.current ?? window}
          onChange={(value) => setResult(JSON.stringify(value))}
        >
          <button type="button">Studio</button>
        </Affix>
        <div style={{ height: 240 }}>Aurora Studio</div>
      </div>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`children`,Demo:l,code:`import { useRef } from 'react';
import { Affix } from 'atelier-ui/affix';

export default function ChildrenExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window}>
        <strong>Aurora Studio</strong>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}`}];export{u as default};