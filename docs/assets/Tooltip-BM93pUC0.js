import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{qt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{title:`Project settings`,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function o(){let e=[`top`,`bottom`,`left`,`right`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{title:`Aurora Studio`,placement:e[t],children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function s(){return(0,i.jsx)(n,{title:`Aurora Studio`,children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}var c=[{prop:`title`,Demo:a,code:`import { Tooltip } from 'atelier-ui/tooltip';

export default function TitleExample() {
  return (
    <Tooltip title="Project settings">
      <button type="button">Studio</button>
    </Tooltip>
  );
}`},{prop:`placement`,Demo:o,code:`import { useState } from 'react';
import { Tooltip } from 'atelier-ui/tooltip';

export default function PlacementExample() {
  const choices = ['top', 'bottom', 'left', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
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
      <Tooltip title="Aurora Studio" placement={choices[choice]}>
        <button type="button">Studio</button>
      </Tooltip>
    </>
  );
}`},{prop:`children`,Demo:s,code:`import { Tooltip } from 'atelier-ui/tooltip';

export default function ChildrenExample() {
  return (
    <Tooltip title="Aurora Studio">
      <strong>Aurora Studio</strong>
    </Tooltip>
  );
}`}];export{c as default};