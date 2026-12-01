import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{At as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),children:`Aurora Studio`})]})}function o(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Project settings`,open:e,onClose:()=>t(!1),children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>{t(!1),o(`onClose`)},children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:a||`—`})]})}function c(){let[e,t]=(0,r.useState)(!1),a=[`left`,`right`],[o,s]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:o,onChange:e=>s(Number(e.target.value)),children:a.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),placement:a[o],children:`Aurora Studio`})]})}function l(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),width:320,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` `,`maskClosable`]}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),maskClosable:a,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` `,`closeOnEscape`]}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),closeOnEscape:a,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})]})}var p=[{prop:`open`,Demo:a,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`title`,Demo:o,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function TitleExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Project settings" open={open} onClose={() => setOpen(false)}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`onClose`,Demo:s,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function OnCloseExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer
        title="Projects"
        open={open}
        onClose={() => {
          setOpen(false);
          setResult('onClose');
        }}
      >
        Aurora Studio
      </Drawer>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:c,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function PlacementExample() {
  const [open, setOpen] = useState(false);
  const choices = ['left', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        placement{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} placement={choices[choice]}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`width`,Demo:l,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function WidthExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} width={320}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`maskClosable`,Demo:u,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function MaskClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        maskClosable
      </label>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} maskClosable={enabled}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`closeOnEscape`,Demo:d,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function CloseOnEscapeExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closeOnEscape
      </label>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} closeOnEscape={enabled}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`children`,Demo:f,code:`import { useState } from 'react';
import { Drawer } from 'atelier-ui/drawer';

export default function ChildrenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Drawer>
    </>
  );
}`}];export{p as default};