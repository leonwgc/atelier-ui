import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{E as i,T as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){let e=[`vertical`,`horizontal`],[t,r]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{className:`prop-demo__choice`,label:`layout`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,s.jsx)(a,{layout:e[t],children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{children:`Aurora`}),(0,s.jsx)(i,{children:`Orion`})]})})]})}function l(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{onResizeStart:e=>t(JSON.stringify(e)),children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{children:`Aurora`}),(0,s.jsx)(i,{children:`Orion`})]})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{onResize:e=>t(JSON.stringify(e)),children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{children:`Aurora`}),(0,s.jsx)(i,{children:`Orion`})]})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{onResizeEnd:e=>t(JSON.stringify(e)),children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{children:`Aurora`}),(0,s.jsx)(i,{children:`Orion`})]})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`lazy`}),(0,s.jsx)(a,{lazy:e,children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{children:`Aurora`}),(0,s.jsx)(i,{children:`Orion`})]})})]})}function p(){return(0,s.jsx)(a,{children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})}var m=[{prop:`layout`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Splitter, SplitterPanel } from 'atelier-ui/splitter';

export default function LayoutExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="layout"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Splitter layout={choices[choice]}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
    </>
  );
}`},{prop:`onResizeStart`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`onResize`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`onResizeEnd`,Demo:d,code:`import { useState } from 'react';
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
}`},{prop:`lazy`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Splitter, SplitterPanel } from 'atelier-ui/splitter';

export default function LazyExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        lazy
      </Checkbox>
      <Splitter lazy={enabled}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
    </>
  );
}`},{prop:`children`,Demo:p,code:`import { Splitter } from 'atelier-ui/splitter';

export default function ChildrenExample() {
  return (
    <Splitter>
      <strong>Aurora Studio</strong>
    </Splitter>
  );
}`}];export{m as default};