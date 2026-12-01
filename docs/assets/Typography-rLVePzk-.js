import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{xt as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let e=[`section`,`article`,`div`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`as`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{as:e[t],children:`Aurora Studio`})]})}function o(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}var s=[{prop:`as`,Demo:a,code:`import { useState } from 'react';
import { Typography } from 'atelier-ui/typography';

export default function AsExample() {
  const choices = ['section', 'article', 'div'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        as{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Typography as={choices[choice]}>Aurora Studio</Typography>
    </>
  );
}`},{prop:`children`,Demo:o,code:`import { Typography } from 'atelier-ui/typography';

export default function ChildrenExample() {
  return (
    <Typography>
      <strong>Aurora Studio</strong>
    </Typography>
  );
}`}];export{s as default};