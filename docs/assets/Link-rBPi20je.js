import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{_t as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let e=[`success`,`secondary`,`danger`,`warning`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`type`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{href:`https://example.com/`,type:e[t],children:`Aurora Studio`})]})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`strong`]}),(0,i.jsx)(n,{href:`https://example.com/`,strong:e,children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`italic`]}),(0,i.jsx)(n,{href:`https://example.com/`,italic:e,children:`Aurora Studio`})]})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`underline`]}),(0,i.jsx)(n,{href:`https://example.com/`,underline:e,children:`Aurora Studio`})]})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`delete`]}),(0,i.jsx)(n,{href:`https://example.com/`,delete:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`code`]}),(0,i.jsx)(n,{href:`https://example.com/`,code:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`mark`]}),(0,i.jsx)(n,{href:`https://example.com/`,mark:e,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`keyboard`]}),(0,i.jsx)(n,{href:`https://example.com/`,keyboard:e,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{href:`https://example.com/`,disabled:e,children:`Aurora Studio`})]})}function m(){return(0,i.jsx)(n,{href:`https://example.com/`,copyable:!0,children:`Aurora Studio`})}function h(){return(0,i.jsx)(n,{href:`https://example.com/`,editable:!0,children:`Aurora Studio`})}function g(){return(0,i.jsx)(`div`,{style:{maxWidth:120},children:(0,i.jsx)(n,{href:`https://example.com/`,ellipsis:{rows:1,expandable:!0},children:`Aurora Studio · Design systems and component documentation`})})}function _(){return(0,i.jsx)(n,{href:`https://example.com/`,children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function v(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{href:`https://example.com/`,className:`studio-accent`,children:`Aurora Studio`})]})}function y(){return(0,i.jsx)(n,{href:`https://example.com/`,style:{color:`rebeccapurple`},children:`Aurora Studio`})}function b(){return(0,i.jsx)(n,{href:`https://example.com/`,children:`Aurora Studio`})}function x(){return(0,i.jsx)(n,{href:`https://example.com/`,target:`_blank`,children:`Aurora Studio`})}var S=[{prop:`type`,Demo:a,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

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
      <Link href="https://example.com/" type={choices[choice]}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`strong`,Demo:o,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        strong
      </label>
      <Link href="https://example.com/" strong={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`italic`,Demo:s,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        italic
      </label>
      <Link href="https://example.com/" italic={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`underline`,Demo:c,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        underline
      </label>
      <Link href="https://example.com/" underline={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`delete`,Demo:l,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        delete
      </label>
      <Link href="https://example.com/" delete={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`code`,Demo:u,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        code
      </label>
      <Link href="https://example.com/" code={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`mark`,Demo:d,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        mark
      </label>
      <Link href="https://example.com/" mark={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`keyboard`,Demo:f,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        keyboard
      </label>
      <Link href="https://example.com/" keyboard={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`disabled`,Demo:p,code:`import { useState } from 'react';
import { Link } from 'atelier-ui/typography';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Link href="https://example.com/" disabled={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`copyable`,Demo:m,code:`import { Link } from 'atelier-ui/typography';

export default function CopyableExample() {
  return (
    <Link href="https://example.com/" copyable>
      Aurora Studio
    </Link>
  );
}`},{prop:`editable`,Demo:h,code:`import { Link } from 'atelier-ui/typography';

export default function EditableExample() {
  return (
    <Link href="https://example.com/" editable>
      Aurora Studio
    </Link>
  );
}`},{prop:`ellipsis`,Demo:g,code:`import { Link } from 'atelier-ui/typography';

export default function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Link href="https://example.com/" ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Link>
    </div>
  );
}`},{prop:`children`,Demo:_,code:`import { Link } from 'atelier-ui/typography';

export default function ChildrenExample() {
  return (
    <Link href="https://example.com/">
      <strong>Aurora Studio</strong>
    </Link>
  );
}`},{prop:`className`,Demo:v,code:`import { Link } from 'atelier-ui/typography';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Link href="https://example.com/" className="studio-accent">
        Aurora Studio
      </Link>
    </>
  );
}`},{prop:`style`,Demo:y,code:`import { Link } from 'atelier-ui/typography';

export default function StyleExample() {
  return (
    <Link href="https://example.com/" style={{ color: 'rebeccapurple' }}>
      Aurora Studio
    </Link>
  );
}`},{prop:`href`,Demo:b,code:`import { Link } from 'atelier-ui/typography';

export default function HrefExample() {
  return <Link href="https://example.com/">Aurora Studio</Link>;
}`},{prop:`target`,Demo:x,code:`import { Link } from 'atelier-ui/typography';

export default function TargetExample() {
  return (
    <Link href="https://example.com/" target="_blank">
      Aurora Studio
    </Link>
  );
}`}];export{S as default};