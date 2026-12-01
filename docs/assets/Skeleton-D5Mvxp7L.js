import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Bt as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`active`]}),(0,i.jsx)(n,{active:e})]})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`avatar`]}),(0,i.jsx)(n,{avatar:e})]})}function s(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`title`]}),(0,i.jsx)(n,{title:e})]})}function c(){return(0,i.jsx)(n,{paragraph:{rows:4}})}var l=[{prop:`active`,Demo:a,code:`import { useState } from 'react';
import { Skeleton } from 'atelier-ui/skeleton';

export default function ActiveExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        active
      </label>
      <Skeleton active={enabled} />
    </>
  );
}`},{prop:`avatar`,Demo:o,code:`import { useState } from 'react';
import { Skeleton } from 'atelier-ui/skeleton';

export default function AvatarExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        avatar
      </label>
      <Skeleton avatar={enabled} />
    </>
  );
}`},{prop:`title`,Demo:s,code:`import { useState } from 'react';
import { Skeleton } from 'atelier-ui/skeleton';

export default function TitleExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        title
      </label>
      <Skeleton title={enabled} />
    </>
  );
}`},{prop:`paragraph`,Demo:c,code:`import { Skeleton } from 'atelier-ui/skeleton';

export default function ParagraphExample() {
  return <Skeleton paragraph={{ rows: 4 }} />;
}`}];export{l as default};