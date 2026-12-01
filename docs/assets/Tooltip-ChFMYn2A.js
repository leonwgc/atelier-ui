import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{kt as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){return(0,o.jsx)(i,{title:`Project settings`,children:(0,o.jsx)(n,{type:`button`,children:`Studio`})})}function c(){let e=[`top`,`bottom`,`left`,`right`],[t,s]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>s(Number(e))}),(0,o.jsx)(i,{title:`Aurora Studio`,placement:e[t],children:(0,o.jsx)(n,{type:`button`,children:`Studio`})})]})}function l(){return(0,o.jsx)(i,{title:`Aurora Studio`,children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}function u(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{onClick:()=>t(!e),children:`Toggle hint`}),(0,o.jsx)(i,{open:e,title:`Visible on request`,children:(0,o.jsx)(`span`,{children:`Project name`})})]})}function d(){return(0,o.jsx)(i,{defaultOpen:!0,title:`Enter a unique name`,children:(0,o.jsx)(n,{children:`Project name`})})}function f(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{onOpenChange:t,title:`Updated today`,children:(0,o.jsx)(n,{children:`Activity`})}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e?`Hint open`:`Hint closed`})]})}var p=[{prop:`title`,Demo:s,code:`import { Button } from 'atelier-ui/button';
import { Tooltip } from 'atelier-ui/tooltip';

export default function TitleExample() {
  return (
    <Tooltip title="Project settings">
      <Button type="button">Studio</Button>
    </Tooltip>
  );
}`},{prop:`placement`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Tooltip } from 'atelier-ui/tooltip';

export default function PlacementExample() {
  const choices = ['top', 'bottom', 'left', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Tooltip title="Aurora Studio" placement={choices[choice]}>
        <Button type="button">Studio</Button>
      </Tooltip>
    </>
  );
}`},{prop:`children`,Demo:l,code:`import { Tooltip } from 'atelier-ui/tooltip';

export default function ChildrenExample() {
  return (
    <Tooltip title="Aurora Studio">
      <strong>Aurora Studio</strong>
    </Tooltip>
  );
}`},{prop:`open`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tooltip } from 'atelier-ui/tooltip';

export default function OpenExample() {
  const [open, setOpen] = useState(false);
  return <>
    <Button onClick={() => setOpen(!open)}>Toggle hint</Button>
    <Tooltip open={open} title="Visible on request"><span>Project name</span></Tooltip>
  </>;
}`},{prop:`defaultOpen`,Demo:d,code:`import { Button } from 'atelier-ui/button';
import { Tooltip } from 'atelier-ui/tooltip';

export default function DefaultOpenExample() {
  return <Tooltip defaultOpen title="Enter a unique name"><Button>Project name</Button></Tooltip>;
}`},{prop:`onOpenChange`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tooltip } from 'atelier-ui/tooltip';

export default function OnOpenChangeExample() {
  const [open, setOpen] = useState(false);
  return <>
    <Tooltip onOpenChange={setOpen} title="Updated today"><Button>Activity</Button></Tooltip>
    <output aria-live="polite">{open ? 'Hint open' : 'Hint closed'}</output>
  </>;
}`}];export{p as default};