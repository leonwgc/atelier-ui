import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{Ct as i,ut as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){return(0,s.jsx)(i,{title:`Project settings`,children:`Aurora Studio`})}function l(){return(0,s.jsx)(i,{extra:(0,s.jsx)(n,{type:`button`,children:`Details`}),children:`Aurora Studio`})}function u(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`hoverable`}),(0,s.jsx)(i,{hoverable:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`bordered`}),(0,s.jsx)(i,{bordered:e,children:`Aurora Studio`})]})}function f(){return(0,s.jsx)(i,{children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})}function p(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`Loading project`}),(0,s.jsx)(i,{title:`Project`,loading:e,children:`Aurora Studio`})]})}function m(){return(0,s.jsx)(i,{cover:(0,s.jsx)(`div`,{style:{background:`var(--at-color-primary-soft)`,padding:24},children:(0,s.jsx)(a,{name:`folder`,size:32})}),children:`Aurora Studio`})}function h(){let[e,t]=(0,o.useState)(!1);return(0,s.jsx)(i,{title:`Aurora Studio`,actions:(0,s.jsx)(n,{size:`sm`,onClick:()=>t(!e),children:e?`Unsave`:`Save`}),children:e?`Saved projects`:`Recent projects`})}var g=[{prop:`title`,Demo:c,code:`import { Card } from 'atelier-ui/card';

export default function TitleExample() {
  return <Card title="Project settings">Aurora Studio</Card>;
}`},{prop:`extra`,Demo:l,code:`import { Button } from 'atelier-ui/button';
import { Card } from 'atelier-ui/card';

export default function ExtraExample() {
  return <Card extra={<Button type="button">Details</Button>}>Aurora Studio</Card>;
}`},{prop:`hoverable`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Card } from 'atelier-ui/card';

export default function HoverableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        hoverable
      </Checkbox>
      <Card hoverable={enabled}>Aurora Studio</Card>
    </>
  );
}`},{prop:`bordered`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Card } from 'atelier-ui/card';

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        bordered
      </Checkbox>
      <Card bordered={enabled}>Aurora Studio</Card>
    </>
  );
}`},{prop:`children`,Demo:f,code:`import { Card } from 'atelier-ui/card';

export default function ChildrenExample() {
  return (
    <Card>
      <strong>Aurora Studio</strong>
    </Card>
  );
}`},{prop:`loading`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Card } from 'atelier-ui/card';

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return <>
    <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>Loading project</Checkbox>
    <Card title="Project" loading={enabled}>Aurora Studio</Card>
  </>;
}`},{prop:`cover`,Demo:m,code:`import { Icon } from 'atelier-ui/icon';
import { Card } from 'atelier-ui/card';

export default function CoverExample() {
  return <Card cover={<div style={{ background: 'var(--at-color-primary-soft)', padding: 24 }}><Icon name="folder" size={32} /></div>}>Aurora Studio</Card>;
}`},{prop:`actions`,Demo:h,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Card } from 'atelier-ui/card';

export default function ActionsExample() {
  const [saved, setSaved] = useState(false);
  return <Card title="Aurora Studio" actions={<Button size="sm" onClick={() => setSaved(!saved)}>{saved ? 'Unsave' : 'Save'}</Button>}>
    {saved ? 'Saved projects' : 'Recent projects'}
  </Card>;
}`}];export{g as default};