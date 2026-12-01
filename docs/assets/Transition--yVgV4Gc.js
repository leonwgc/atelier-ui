import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{t as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})]})}function l(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,timeout:900,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,o.useState)(!0),[r,c]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(i,{checked:r,onChange:e=>c(e.target.checked),children:`appear`}),(0,s.jsx)(a,{in:e,appear:r,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,o.useState)(!1),[r,c]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(i,{checked:r,onChange:e=>c(e.target.checked),children:`mountOnEnter`}),(0,s.jsx)(a,{in:e,mountOnEnter:r,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,o.useState)(!0),[r,c]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(i,{checked:r,onChange:e=>c(e.target.checked),children:`unmountOnExit`}),(0,s.jsx)(a,{in:e,unmountOnExit:r,children:`Aurora Studio`})]})}function m(){let[e,t]=(0,o.useState)(!0),i=[`slide-up`,`none`,`fade`,`collapse`],[c,l]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(r,{className:`prop-demo__choice`,label:`animation`,size:`sm`,options:i.map((e,t)=>({label:String(e),value:String(t)})),value:String(c),onChange:e=>l(Number(e))}),(0,s.jsx)(a,{in:e,animation:i[c],children:`Aurora Studio`})]})}function h(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{in:e,classNames:{entered:`studio-accent`},children:`Aurora Studio`})]})}function g(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,exit:(0,s.jsx)(`em`,{children:`Closing…`}),children:`Aurora Studio`})]})}function _(){let[e,t]=(0,o.useState)(!0),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,onEnter:()=>i(`onEnter`),children:`Aurora Studio`}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function v(){let[e,t]=(0,o.useState)(!0),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,onEntered:()=>i(`onEntered`),children:`Aurora Studio`}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function y(){let[e,t]=(0,o.useState)(!0),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,onExit:()=>i(`onExit`),children:`Aurora Studio`}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function b(){let[e,t]=(0,o.useState)(!0),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(a,{in:e,onExited:()=>i(`onExited`),children:`Aurora Studio`}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function x(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Toggle`}),(0,s.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{in:e,childrenClassName:`studio-accent`,children:`Aurora Studio`})]})}var S=[{prop:`children`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function ChildrenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown}>
        <strong>Aurora Studio</strong>
      </Transition>
    </>
  );
}`},{prop:`in`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function InExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown}>Aurora Studio</Transition>
    </>
  );
}`},{prop:`timeout`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function TimeoutExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} timeout={900}>
        Aurora Studio
      </Transition>
    </>
  );
}`},{prop:`appear`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Transition } from 'atelier-ui/transition';

export default function AppearExample() {
  const [shown, setShown] = useState(true);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        appear
      </Checkbox>
      <Transition in={shown} appear={enabled}>
        Aurora Studio
      </Transition>
    </>
  );
}`},{prop:`mountOnEnter`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Transition } from 'atelier-ui/transition';

export default function MountOnEnterExample() {
  const [shown, setShown] = useState(false);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mountOnEnter
      </Checkbox>
      <Transition in={shown} mountOnEnter={enabled}>
        Aurora Studio
      </Transition>
    </>
  );
}`},{prop:`unmountOnExit`,Demo:p,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Transition } from 'atelier-ui/transition';

export default function UnmountOnExitExample() {
  const [shown, setShown] = useState(true);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        unmountOnExit
      </Checkbox>
      <Transition in={shown} unmountOnExit={enabled}>
        Aurora Studio
      </Transition>
    </>
  );
}`},{prop:`animation`,Demo:m,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Transition } from 'atelier-ui/transition';

export default function AnimationExample() {
  const [shown, setShown] = useState(true);
  const choices = ['slide-up', 'none', 'fade', 'collapse'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Select
        className="prop-demo__choice"
        label="animation"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Transition in={shown} animation={choices[choice]}>
        Aurora Studio
      </Transition>
    </>
  );
}`},{prop:`classNames`,Demo:h,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function ClassNamesExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Transition in={shown} classNames={{ entered: 'studio-accent' }}>
        Aurora Studio
      </Transition>
    </>
  );
}`},{prop:`exit`,Demo:g,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function ExitExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} exit={<em>Closing…</em>}>
        Aurora Studio
      </Transition>
    </>
  );
}`},{prop:`onEnter`,Demo:_,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function OnEnterExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onEnter={() => setResult('onEnter')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onEntered`,Demo:v,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function OnEnteredExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onEntered={() => setResult('onEntered')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onExit`,Demo:y,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function OnExitExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onExit={() => setResult('onExit')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onExited`,Demo:b,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function OnExitedExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onExited={() => setResult('onExited')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`childrenClassName`,Demo:x,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Transition } from 'atelier-ui/transition';

export default function ChildrenClassNameExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Transition in={shown} childrenClassName="studio-accent">
        Aurora Studio
      </Transition>
    </>
  );
}`}];export{S as default};