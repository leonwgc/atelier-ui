import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{sn as n}from"./index-DklxuPHj.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!1);return(0,i.jsx)(n,{label:`Password`,defaultValue:`example`,visible:e,onVisibleChange:t})}function o(){return(0,i.jsx)(n,{label:`Password`,defaultValue:`example`,defaultVisible:!0})}function s(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{label:`Password`,onVisibleChange:t}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e?`Visible`:`Hidden`})]})}var c=[{prop:`visible`,Demo:a,code:`import { useState } from 'react';
import { InputPassword } from 'atelier-ui/input-password';

export default function VisibleExample() {
  const [visible, setVisible] = useState(false);
  return <InputPassword label="Password" defaultValue="example" visible={visible} onVisibleChange={setVisible} />;
}`},{prop:`defaultVisible`,Demo:o,code:`import { InputPassword } from 'atelier-ui/input-password';

export default function DefaultVisibleExample() {
  return <InputPassword label="Password" defaultValue="example" defaultVisible />;
}`},{prop:`onVisibleChange`,Demo:s,code:`import { useState } from 'react';
import { InputPassword } from 'atelier-ui/input-password';

export default function OnVisibleChangeExample() {
  const [visible, setVisible] = useState(false);
  return <>
    <InputPassword label="Password" onVisibleChange={setVisible} />
    <output aria-live="polite">{visible ? 'Visible' : 'Hidden'}</output>
  </>;
}`}];export{c as default};