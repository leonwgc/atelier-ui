import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{t as r}from"./Skeleton-CBtfR2NX.js";var i=e(),a=t();function o(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`active`}),(0,a.jsx)(r,{active:e})]})}function s(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`avatar`}),(0,a.jsx)(r,{avatar:e})]})}function c(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`title`}),(0,a.jsx)(r,{title:e})]})}function l(){return(0,a.jsx)(r,{paragraph:{rows:4}})}function u(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`Loading activity`}),(0,a.jsx)(r,{loading:e,active:!0,children:`Project activity is up to date.`})]})}var d=[{prop:`active`,Demo:o,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Skeleton } from 'atelier-ui/skeleton';

export default function ActiveExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        active
      </Checkbox>
      <Skeleton active={enabled} />
    </>
  );
}`},{prop:`avatar`,Demo:s,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Skeleton } from 'atelier-ui/skeleton';

export default function AvatarExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        avatar
      </Checkbox>
      <Skeleton avatar={enabled} />
    </>
  );
}`},{prop:`title`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Skeleton } from 'atelier-ui/skeleton';

export default function TitleExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        title
      </Checkbox>
      <Skeleton title={enabled} />
    </>
  );
}`},{prop:`paragraph`,Demo:l,code:`import { Skeleton } from 'atelier-ui/skeleton';

export default function ParagraphExample() {
  return <Skeleton paragraph={{ rows: 4 }} />;
}`},{prop:`loading`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Skeleton } from 'atelier-ui/skeleton';

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return <>
    <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>Loading activity</Checkbox>
    <Skeleton loading={enabled} active>Project activity is up to date.</Skeleton>
  </>;
}`}];export{d as default};