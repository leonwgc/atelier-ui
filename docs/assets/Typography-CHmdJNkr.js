import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{lt as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){let e=[`section`,`article`,`div`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`as`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>o(Number(e))}),(0,a.jsx)(r,{as:e[t],children:`Aurora Studio`})]})}function s(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}var c=[{prop:`as`,Demo:o,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Typography } from 'atelier-ui/typography';

export default function AsExample() {
  const choices = ['section', 'article', 'div'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="as"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Typography as={choices[choice]}>Aurora Studio</Typography>
    </>
  );
}`},{prop:`children`,Demo:s,code:`import { Typography } from 'atelier-ui/typography';

export default function ChildrenExample() {
  return (
    <Typography>
      <strong>Aurora Studio</strong>
    </Typography>
  );
}`}];export{c as default};