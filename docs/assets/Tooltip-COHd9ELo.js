import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{ln as r,qt as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){return(0,o.jsx)(i,{title:`Project settings`,children:(0,o.jsx)(r,{type:`button`,children:`Studio`})})}function c(){let e=[`top`,`bottom`,`left`,`right`],[t,s]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>s(Number(e))}),(0,o.jsx)(i,{title:`Aurora Studio`,placement:e[t],children:(0,o.jsx)(r,{type:`button`,children:`Studio`})})]})}function l(){return(0,o.jsx)(i,{title:`Aurora Studio`,children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}var u=[{prop:`title`,Demo:s,code:`import { Button } from 'atelier-ui/button';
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
}`}];export{u as default};