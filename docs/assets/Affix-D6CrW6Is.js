import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{et as r}from"./index-Xcosv4wj.js";var i=e(),a=t();function o(){let e=(0,i.useRef)(null);return(0,a.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,a.jsx)(`p`,{children:`↓`}),(0,a.jsx)(r,{target:()=>e.current??window,offsetTop:32,children:(0,a.jsx)(n,{type:`button`,children:`Studio`})}),(0,a.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]})}function s(){let e=(0,i.useRef)(null);return(0,a.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,a.jsx)(`div`,{style:{height:200},children:`↓`}),(0,a.jsx)(r,{target:()=>e.current??window,offsetBottom:16,children:(0,a.jsx)(n,{type:`button`,children:`Studio`})}),(0,a.jsx)(`p`,{children:`Aurora Studio`})]})}function c(){let e=(0,i.useRef)(null);return(0,a.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,a.jsx)(`p`,{children:`↓`}),(0,a.jsx)(r,{target:()=>e.current??window,children:(0,a.jsx)(n,{type:`button`,children:`Studio`})}),(0,a.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]})}function l(){let[e,t]=(0,i.useState)(``),o=(0,i.useRef)(null);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`div`,{ref:o,style:{height:140,overflow:`auto`},children:[(0,a.jsx)(`p`,{children:`↓`}),(0,a.jsx)(r,{target:()=>o.current??window,onChange:e=>t(JSON.stringify(e)),children:(0,a.jsx)(n,{type:`button`,children:`Studio`})}),(0,a.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let e=(0,i.useRef)(null);return(0,a.jsxs)(`div`,{ref:e,style:{height:140,overflow:`auto`},children:[(0,a.jsx)(`p`,{children:`↓`}),(0,a.jsx)(r,{target:()=>e.current??window,children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})}),(0,a.jsx)(`div`,{style:{height:240},children:`Aurora Studio`})]})}var d=[{prop:`offsetTop`,Demo:o,code:`import { useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Affix } from 'atelier-ui/affix';

export default function OffsetTopExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window} offsetTop={32}>
        <Button type="button">Studio</Button>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}`},{prop:`offsetBottom`,Demo:s,code:`import { useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Affix } from 'atelier-ui/affix';

export default function OffsetBottomExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <div style={{ height: 200 }}>↓</div>
      <Affix target={() => scrollBox.current ?? window} offsetBottom={16}>
        <Button type="button">Studio</Button>
      </Affix>
      <p>Aurora Studio</p>
    </div>
  );
}`},{prop:`target`,Demo:c,code:`import { useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Affix } from 'atelier-ui/affix';

export default function TargetExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window}>
        <Button type="button">Studio</Button>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}`},{prop:`onChange`,Demo:l,code:`import { useState, useRef } from 'react';
import { Button } from 'atelier-ui/button';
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
          <Button type="button">Studio</Button>
        </Affix>
        <div style={{ height: 240 }}>Aurora Studio</div>
      </div>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`children`,Demo:u,code:`import { useRef } from 'react';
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
}`}];export{d as default};