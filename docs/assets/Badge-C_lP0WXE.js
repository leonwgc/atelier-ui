import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Kt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{count:7,children:`Inbox`})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` dot`]}),(0,i.jsx)(n,{count:8,dot:e,children:`Inbox`})]})}function s(){return(0,i.jsx)(n,{count:18,overflowCount:9,children:`Inbox`})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showZero`]}),(0,i.jsx)(n,{count:0,showZero:e,children:`Inbox`})]})}function l(){let e=[`processing`,`error`,`warning`,`success`,`default`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{count:8,status:e[t],children:`Inbox`})]})}function u(){return(0,i.jsx)(n,{count:8,status:`processing`,text:`In review`,children:`Inbox`})}function d(){return(0,i.jsx)(n,{count:8,children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}var f=[{prop:`count`,Demo:a,code:`import { Badge } from 'atelier-ui/badge';

export default function CountExample() {
  return <Badge count={7}>Inbox</Badge>;
}`},{prop:`dot`,Demo:o,code:`import { useState } from 'react';
import { Badge } from 'atelier-ui/badge';

export default function DotExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} /> dot
      </label>
      <Badge count={8} dot={enabled}>
        Inbox
      </Badge>
    </>
  );
}`},{prop:`overflowCount`,Demo:s,code:`import { Badge } from 'atelier-ui/badge';

export default function OverflowCountExample() {
  return (
    <Badge count={18} overflowCount={9}>
      Inbox
    </Badge>
  );
}`},{prop:`showZero`,Demo:c,code:`import { useState } from 'react';
import { Badge } from 'atelier-ui/badge';

export default function ShowZeroExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showZero
      </label>
      <Badge count={0} showZero={enabled}>
        Inbox
      </Badge>
    </>
  );
}`},{prop:`status`,Demo:l,code:`import { useState } from 'react';
import { Badge } from 'atelier-ui/badge';

export default function StatusExample() {
  const choices = ['processing', 'error', 'warning', 'success', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Badge count={8} status={choices[choice]}>
        Inbox
      </Badge>
    </>
  );
}`},{prop:`text`,Demo:u,code:`import { Badge } from 'atelier-ui/badge';

export default function TextExample() {
  return (
    <Badge count={8} status="processing" text="In review">
      Inbox
    </Badge>
  );
}`},{prop:`children`,Demo:d,code:`import { Badge } from 'atelier-ui/badge';

export default function ChildrenExample() {
  return (
    <Badge count={8}>
      <strong>Aurora Studio</strong>
    </Badge>
  );
}`}];export{f as default};