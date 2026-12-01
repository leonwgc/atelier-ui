import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{zt as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){let[e,t]=(0,i.useState)(!1);return(0,a.jsx)(r,{label:`Password`,defaultValue:`example`,visible:e,onVisibleChange:t})}function s(){return(0,a.jsx)(r,{label:`Password`,defaultValue:`example`,defaultVisible:!0})}function c(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{label:`Password`,onVisibleChange:t}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e?`Visible`:`Hidden`})]})}function l(){let e=[`outlined`,`filled`,`borderless`,`underlined`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{label:`variant`,className:`prop-demo__choice`,size:`sm`,options:e.map((e,t)=>({value:String(t),label:e})),value:String(t),onChange:e=>o(Number(e))}),(0,a.jsx)(r,{label:`Access code`,variant:e[t]})]})}function u(){return(0,a.jsx)(r,{label:`Access code`,showCount:!0,maxLength:32})}var d=[{prop:`visible`,Demo:o,code:`import { useState } from 'react';
import { InputPassword } from 'atelier-ui/input-password';

export default function VisibleExample() {
  const [visible, setVisible] = useState(false);
  return <InputPassword label="Password" defaultValue="example" visible={visible} onVisibleChange={setVisible} />;
}`},{prop:`defaultVisible`,Demo:s,code:`import { InputPassword } from 'atelier-ui/input-password';

export default function DefaultVisibleExample() {
  return <InputPassword label="Password" defaultValue="example" defaultVisible />;
}`},{prop:`onVisibleChange`,Demo:c,code:`import { useState } from 'react';
import { InputPassword } from 'atelier-ui/input-password';

export default function OnVisibleChangeExample() {
  const [visible, setVisible] = useState(false);
  return <>
    <InputPassword label="Password" onVisibleChange={setVisible} />
    <output aria-live="polite">{visible ? 'Visible' : 'Hidden'}</output>
  </>;
}`},{prop:`variant`,Demo:l,code:`import { Select } from 'atelier-ui/select';
import { useState } from 'react';
import { InputPassword } from 'atelier-ui/input-password';

export default function VariantExample() {
  const choices = ["outlined", "filled", "borderless", "underlined"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="variant" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <InputPassword label="Access code" variant={choices[index]} />
  </>;
}`},{prop:`showCount`,Demo:u,code:`import { InputPassword } from 'atelier-ui/input-password';

export default function ShowCountExample() {
  return <InputPassword label="Access code" showCount maxLength={32} />;
}`}];export{d as default};