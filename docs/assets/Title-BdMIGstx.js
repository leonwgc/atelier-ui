import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{bt as r,nn as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){let e=[3,1,2,4,5],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`level`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(r,{level:e[t],children:`Aurora Studio`})]})}function c(){let e=[`success`,`secondary`,`danger`,`warning`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(r,{type:e[t],children:`Aurora Studio`})]})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`strong`}),(0,o.jsx)(r,{strong:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`italic`}),(0,o.jsx)(r,{italic:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`underline`}),(0,o.jsx)(r,{underline:e,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`delete`}),(0,o.jsx)(r,{delete:e,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`code`}),(0,o.jsx)(r,{code:e,children:`Aurora Studio`})]})}function m(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`mark`}),(0,o.jsx)(r,{mark:e,children:`Aurora Studio`})]})}function h(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`keyboard`}),(0,o.jsx)(r,{keyboard:e,children:`Aurora Studio`})]})}function g(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(r,{disabled:e,children:`Aurora Studio`})]})}function _(){return(0,o.jsx)(r,{copyable:!0,children:`Aurora Studio`})}function v(){return(0,o.jsx)(r,{editable:!0,children:`Aurora Studio`})}function y(){return(0,o.jsx)(`div`,{style:{maxWidth:120},children:(0,o.jsx)(r,{ellipsis:{rows:1,expandable:!0},children:`Aurora Studio · Design systems and component documentation`})})}function b(){return(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}function x(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsx)(r,{className:`studio-accent`,children:`Aurora Studio`})]})}function S(){return(0,o.jsx)(r,{style:{color:`rebeccapurple`},children:`Aurora Studio`})}var C=[{prop:`level`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Title } from 'atelier-ui/typography';

export default function LevelExample() {
  const choices = [3, 1, 2, 4, 5] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="level"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Title level={choices[choice]}>Aurora Studio</Title>
    </>
  );
}`},{prop:`type`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Title } from 'atelier-ui/typography';

export default function TypeExample() {
  const choices = ['success', 'secondary', 'danger', 'warning'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Title type={choices[choice]}>Aurora Studio</Title>
    </>
  );
}`},{prop:`strong`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        strong
      </Checkbox>
      <Title strong={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`italic`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        italic
      </Checkbox>
      <Title italic={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`underline`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        underline
      </Checkbox>
      <Title underline={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`delete`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        delete
      </Checkbox>
      <Title delete={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`code`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        code
      </Checkbox>
      <Title code={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`mark`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mark
      </Checkbox>
      <Title mark={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`keyboard`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        keyboard
      </Checkbox>
      <Title keyboard={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`disabled`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Title } from 'atelier-ui/typography';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Title disabled={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`copyable`,Demo:_,code:`import { Title } from 'atelier-ui/typography';

export default function CopyableExample() {
  return <Title copyable>Aurora Studio</Title>;
}`},{prop:`editable`,Demo:v,code:`import { Title } from 'atelier-ui/typography';

export default function EditableExample() {
  return <Title editable>Aurora Studio</Title>;
}`},{prop:`ellipsis`,Demo:y,code:`import { Title } from 'atelier-ui/typography';

export default function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Title ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Title>
    </div>
  );
}`},{prop:`children`,Demo:b,code:`import { Title } from 'atelier-ui/typography';

export default function ChildrenExample() {
  return (
    <Title>
      <strong>Aurora Studio</strong>
    </Title>
  );
}`},{prop:`className`,Demo:x,code:`import { Title } from 'atelier-ui/typography';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Title className="studio-accent">Aurora Studio</Title>
    </>
  );
}`},{prop:`style`,Demo:S,code:`import { Title } from 'atelier-ui/typography';

export default function StyleExample() {
  return <Title style={{ color: 'rebeccapurple' }}>Aurora Studio</Title>;
}`}];export{C as default};