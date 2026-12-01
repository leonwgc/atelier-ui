import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{mt as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{title:`Projects`,open:e,onClose:()=>t(!1),children:`Aurora Studio`})]})}function l(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{title:`Project settings`,open:e,onClose:()=>t(!1),children:`Aurora Studio`})]})}function u(){let[e,t]=(0,o.useState)(!1),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{title:`Projects`,open:e,onClose:()=>{t(!1),i(`onClose`)},children:`Aurora Studio`}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function d(){let[e,t]=(0,o.useState)(!1),i=[`left`,`right`,`top`,`bottom`],[c,l]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:i.map((e,t)=>({label:String(e),value:String(t)})),value:String(c),onChange:e=>l(Number(e))}),(0,s.jsx)(a,{title:`Projects`,open:e,onClose:()=>t(!1),placement:i[c],children:`Aurora Studio`})]})}function f(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{title:`Projects`,open:e,onClose:()=>t(!1),width:320,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,o.useState)(!1),[r,c]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(i,{checked:r,onChange:e=>c(e.target.checked),children:`maskClosable`}),(0,s.jsx)(a,{title:`Projects`,open:e,onClose:()=>t(!1),maskClosable:r,children:`Aurora Studio`})]})}function m(){let[e,t]=(0,o.useState)(!1),[r,c]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(i,{checked:r,onChange:e=>c(e.target.checked),children:`closeOnEscape`}),(0,s.jsx)(a,{title:`Projects`,open:e,onClose:()=>t(!1),closeOnEscape:r,children:`Aurora Studio`})]})}function h(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{title:`Projects`,open:e,onClose:()=>t(!1),children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})]})}function g(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{onClick:()=>t(!0),children:`Review details`}),(0,s.jsx)(a,{title:`Review`,placement:`bottom`,height:240,open:e,onClose:()=>t(!1),children:`Project details`})]})}var _=[{prop:`open`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Drawer } from 'atelier-ui/drawer';

export default function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`title`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Drawer } from 'atelier-ui/drawer';

export default function TitleExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Drawer title="Project settings" open={open} onClose={() => setOpen(false)}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`onClose`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Drawer } from 'atelier-ui/drawer';

export default function OnCloseExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
}`},{prop:`placement`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Drawer } from 'atelier-ui/drawer';

export default function PlacementExample() {
  const [open, setOpen] = useState(false);
  const choices = ['left', 'right', 'top', 'bottom'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} placement={choices[choice]}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`width`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Drawer } from 'atelier-ui/drawer';

export default function WidthExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} width={320}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`maskClosable`,Demo:p,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Drawer } from 'atelier-ui/drawer';

export default function MaskClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        maskClosable
      </Checkbox>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} maskClosable={enabled}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`closeOnEscape`,Demo:m,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Drawer } from 'atelier-ui/drawer';

export default function CloseOnEscapeExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closeOnEscape
      </Checkbox>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} closeOnEscape={enabled}>
        Aurora Studio
      </Drawer>
    </>
  );
}`},{prop:`children`,Demo:h,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Drawer } from 'atelier-ui/drawer';

export default function ChildrenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Drawer>
    </>
  );
}`},{prop:`height`,Demo:g,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Drawer } from 'atelier-ui/drawer';

export default function HeightExample() {
  const [open, setOpen] = useState(false);
  return <>
    <Button onClick={() => setOpen(true)}>Review details</Button>
    <Drawer title="Review" placement="bottom" height={240} open={open} onClose={() => setOpen(false)}>Project details</Drawer>
  </>;
}`}];export{_ as default};