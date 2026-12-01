import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{bt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=[3,1,2,4,5],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`level`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{level:e[t],children:`Aurora Studio`})]})}function o(){let e=[`success`,`secondary`,`danger`,`warning`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`type`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{type:e[t],children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`strong`]}),(0,i.jsx)(n,{strong:e,children:`Aurora Studio`})]})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`italic`]}),(0,i.jsx)(n,{italic:e,children:`Aurora Studio`})]})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`underline`]}),(0,i.jsx)(n,{underline:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`delete`]}),(0,i.jsx)(n,{delete:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`code`]}),(0,i.jsx)(n,{code:e,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`mark`]}),(0,i.jsx)(n,{mark:e,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`keyboard`]}),(0,i.jsx)(n,{keyboard:e,children:`Aurora Studio`})]})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{disabled:e,children:`Aurora Studio`})]})}function h(){return(0,i.jsx)(n,{copyable:!0,children:`Aurora Studio`})}function g(){return(0,i.jsx)(n,{editable:!0,children:`Aurora Studio`})}function _(){return(0,i.jsx)(`div`,{style:{maxWidth:120},children:(0,i.jsx)(n,{ellipsis:{rows:1,expandable:!0},children:`Aurora Studio · Design systems and component documentation`})})}function v(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function y(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{className:`studio-accent`,children:`Aurora Studio`})]})}function b(){return(0,i.jsx)(n,{style:{color:`rebeccapurple`},children:`Aurora Studio`})}var x=[{prop:`level`,Demo:a,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function LevelExample() {
  const choices = [3, 1, 2, 4, 5] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        level{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Title level={choices[choice]}>Aurora Studio</Title>
    </>
  );
}`},{prop:`type`,Demo:o,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function TypeExample() {
  const choices = ['success', 'secondary', 'danger', 'warning'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        type{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Title type={choices[choice]}>Aurora Studio</Title>
    </>
  );
}`},{prop:`strong`,Demo:s,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        strong
      </label>
      <Title strong={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`italic`,Demo:c,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        italic
      </label>
      <Title italic={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`underline`,Demo:l,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        underline
      </label>
      <Title underline={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`delete`,Demo:u,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        delete
      </label>
      <Title delete={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`code`,Demo:d,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        code
      </label>
      <Title code={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`mark`,Demo:f,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        mark
      </label>
      <Title mark={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`keyboard`,Demo:p,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        keyboard
      </label>
      <Title keyboard={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`disabled`,Demo:m,code:`import { useState } from 'react';
import { Title } from 'atelier-ui/typography';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Title disabled={enabled}>Aurora Studio</Title>
    </>
  );
}`},{prop:`copyable`,Demo:h,code:`import { Title } from 'atelier-ui/typography';

export default function CopyableExample() {
  return <Title copyable>Aurora Studio</Title>;
}`},{prop:`editable`,Demo:g,code:`import { Title } from 'atelier-ui/typography';

export default function EditableExample() {
  return <Title editable>Aurora Studio</Title>;
}`},{prop:`ellipsis`,Demo:_,code:`import { Title } from 'atelier-ui/typography';

export default function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Title ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Title>
    </div>
  );
}`},{prop:`children`,Demo:v,code:`import { Title } from 'atelier-ui/typography';

export default function ChildrenExample() {
  return (
    <Title>
      <strong>Aurora Studio</strong>
    </Title>
  );
}`},{prop:`className`,Demo:y,code:`import { Title } from 'atelier-ui/typography';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Title className="studio-accent">Aurora Studio</Title>
    </>
  );
}`},{prop:`style`,Demo:b,code:`import { Title } from 'atelier-ui/typography';

export default function StyleExample() {
  return <Title style={{ color: 'rebeccapurple' }}>Aurora Studio</Title>;
}`}];export{x as default};