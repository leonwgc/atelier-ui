import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{nn as r,vt as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){let e=[`success`,`secondary`,`danger`,`warning`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{type:e[t],children:`Aurora Studio`})]})}function c(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`strong`}),(0,o.jsx)(i,{strong:e,children:`Aurora Studio`})]})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`italic`}),(0,o.jsx)(i,{italic:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`underline`}),(0,o.jsx)(i,{underline:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`delete`}),(0,o.jsx)(i,{delete:e,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`code`}),(0,o.jsx)(i,{code:e,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`mark`}),(0,o.jsx)(i,{mark:e,children:`Aurora Studio`})]})}function m(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`keyboard`}),(0,o.jsx)(i,{keyboard:e,children:`Aurora Studio`})]})}function h(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(i,{disabled:e,children:`Aurora Studio`})]})}function g(){return(0,o.jsx)(i,{copyable:!0,children:`Aurora Studio`})}function _(){return(0,o.jsx)(i,{editable:!0,children:`Aurora Studio`})}function v(){return(0,o.jsx)(`div`,{style:{maxWidth:120},children:(0,o.jsx)(i,{ellipsis:{rows:1,expandable:!0},children:`Aurora Studio · Design systems and component documentation`})})}function y(){return(0,o.jsx)(i,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}function b(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsx)(i,{className:`studio-accent`,children:`Aurora Studio`})]})}function x(){return(0,o.jsx)(i,{style:{color:`rebeccapurple`},children:`Aurora Studio`})}var S=[{prop:`type`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Paragraph } from 'atelier-ui/typography';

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
      <Paragraph type={choices[choice]}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`strong`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        strong
      </Checkbox>
      <Paragraph strong={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`italic`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        italic
      </Checkbox>
      <Paragraph italic={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`underline`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        underline
      </Checkbox>
      <Paragraph underline={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`delete`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        delete
      </Checkbox>
      <Paragraph delete={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`code`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        code
      </Checkbox>
      <Paragraph code={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`mark`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mark
      </Checkbox>
      <Paragraph mark={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`keyboard`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        keyboard
      </Checkbox>
      <Paragraph keyboard={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`disabled`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Paragraph } from 'atelier-ui/typography';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Paragraph disabled={enabled}>Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`copyable`,Demo:g,code:`import { Paragraph } from 'atelier-ui/typography';

export default function CopyableExample() {
  return <Paragraph copyable>Aurora Studio</Paragraph>;
}`},{prop:`editable`,Demo:_,code:`import { Paragraph } from 'atelier-ui/typography';

export default function EditableExample() {
  return <Paragraph editable>Aurora Studio</Paragraph>;
}`},{prop:`ellipsis`,Demo:v,code:`import { Paragraph } from 'atelier-ui/typography';

export default function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Paragraph ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Paragraph>
    </div>
  );
}`},{prop:`children`,Demo:y,code:`import { Paragraph } from 'atelier-ui/typography';

export default function ChildrenExample() {
  return (
    <Paragraph>
      <strong>Aurora Studio</strong>
    </Paragraph>
  );
}`},{prop:`className`,Demo:b,code:`import { Paragraph } from 'atelier-ui/typography';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Paragraph className="studio-accent">Aurora Studio</Paragraph>
    </>
  );
}`},{prop:`style`,Demo:x,code:`import { Paragraph } from 'atelier-ui/typography';

export default function StyleExample() {
  return <Paragraph style={{ color: 'rebeccapurple' }}>Aurora Studio</Paragraph>;
}`}];export{S as default};