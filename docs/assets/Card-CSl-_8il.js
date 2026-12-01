import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Lt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{title:`Project settings`,children:`Aurora Studio`})}function o(){return(0,i.jsx)(n,{extra:(0,i.jsx)(`button`,{type:`button`,children:`Details`}),children:`Aurora Studio`})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`hoverable`]}),(0,i.jsx)(n,{hoverable:e,children:`Aurora Studio`})]})}function c(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`bordered`]}),(0,i.jsx)(n,{bordered:e,children:`Aurora Studio`})]})}function l(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}var u=[{prop:`title`,Demo:a,code:`import { Card } from 'atelier-ui/card';

export default function TitleExample() {
  return <Card title="Project settings">Aurora Studio</Card>;
}`},{prop:`extra`,Demo:o,code:`import { Card } from 'atelier-ui/card';

export default function ExtraExample() {
  return <Card extra={<button type="button">Details</button>}>Aurora Studio</Card>;
}`},{prop:`hoverable`,Demo:s,code:`import { useState } from 'react';
import { Card } from 'atelier-ui/card';

export default function HoverableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        hoverable
      </label>
      <Card hoverable={enabled}>Aurora Studio</Card>
    </>
  );
}`},{prop:`bordered`,Demo:c,code:`import { useState } from 'react';
import { Card } from 'atelier-ui/card';

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        bordered
      </label>
      <Card bordered={enabled}>Aurora Studio</Card>
    </>
  );
}`},{prop:`children`,Demo:l,code:`import { Card } from 'atelier-ui/card';

export default function ChildrenExample() {
  return (
    <Card>
      <strong>Aurora Studio</strong>
    </Card>
  );
}`}];export{u as default};