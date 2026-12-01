import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{Lt as n,ln as r,nn as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){return(0,o.jsx)(n,{title:`Project settings`,children:`Aurora Studio`})}function c(){return(0,o.jsx)(n,{extra:(0,o.jsx)(r,{type:`button`,children:`Details`}),children:`Aurora Studio`})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`hoverable`}),(0,o.jsx)(n,{hoverable:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`bordered`}),(0,o.jsx)(n,{bordered:e,children:`Aurora Studio`})]})}function d(){return(0,o.jsx)(n,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}var f=[{prop:`title`,Demo:s,code:`import { Card } from 'atelier-ui/card';

export default function TitleExample() {
  return <Card title="Project settings">Aurora Studio</Card>;
}`},{prop:`extra`,Demo:c,code:`import { Button } from 'atelier-ui/button';
import { Card } from 'atelier-ui/card';

export default function ExtraExample() {
  return <Card extra={<Button type="button">Details</Button>}>Aurora Studio</Card>;
}`},{prop:`hoverable`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`bordered`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`children`,Demo:d,code:`import { Card } from 'atelier-ui/card';

export default function ChildrenExample() {
  return (
    <Card>
      <strong>Aurora Studio</strong>
    </Card>
  );
}`}];export{f as default};