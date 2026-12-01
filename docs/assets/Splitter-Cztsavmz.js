import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{D as n,O as r}from"./index-SovvIJ42.js";var i=e(),a=t();function o(){let e=[`vertical`,`horizontal`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[`layout`,` `,(0,a.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,a.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,a.jsx)(n,{layout:e[t],children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{children:`Aurora`}),(0,a.jsx)(r,{children:`Orion`})]})})]})}function s(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{onResizeStart:e=>t(JSON.stringify(e)),children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{children:`Aurora`}),(0,a.jsx)(r,{children:`Orion`})]})}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{onResize:e=>t(JSON.stringify(e)),children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{children:`Aurora`}),(0,a.jsx)(r,{children:`Orion`})]})}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{onResizeEnd:e=>t(JSON.stringify(e)),children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{children:`Aurora`}),(0,a.jsx)(r,{children:`Orion`})]})}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[(0,a.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`lazy`]}),(0,a.jsx)(n,{lazy:e,children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{children:`Aurora`}),(0,a.jsx)(r,{children:`Orion`})]})})]})}function d(){return(0,a.jsx)(n,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}var f=[{prop:`layout`,Demo:o,code:`import { useState } from 'react';
import { Splitter, SplitterPanel } from 'atelier-ui/splitter';

export default function LayoutExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        layout{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Splitter layout={choices[choice]}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
    </>
  );
}`},{prop:`onResizeStart`,Demo:s,code:`import { useState } from 'react';
import { Splitter, SplitterPanel } from 'atelier-ui/splitter';

export default function OnResizeStartExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Splitter onResizeStart={(value) => setResult(JSON.stringify(value))}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onResize`,Demo:c,code:`import { useState } from 'react';
import { Splitter, SplitterPanel } from 'atelier-ui/splitter';

export default function OnResizeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Splitter onResize={(value) => setResult(JSON.stringify(value))}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onResizeEnd`,Demo:l,code:`import { useState } from 'react';
import { Splitter, SplitterPanel } from 'atelier-ui/splitter';

export default function OnResizeEndExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Splitter onResizeEnd={(value) => setResult(JSON.stringify(value))}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`lazy`,Demo:u,code:`import { useState } from 'react';
import { Splitter, SplitterPanel } from 'atelier-ui/splitter';

export default function LazyExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        lazy
      </label>
      <Splitter lazy={enabled}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
    </>
  );
}`},{prop:`children`,Demo:d,code:`import { Splitter } from 'atelier-ui/splitter';

export default function ChildrenExample() {
  return (
    <Splitter>
      <strong>Aurora Studio</strong>
    </Splitter>
  );
}`}];export{f as default};