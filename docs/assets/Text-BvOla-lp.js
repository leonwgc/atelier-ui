import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{yt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=[`success`,`secondary`,`danger`,`warning`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`type`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{type:e[t],children:`Aurora Studio`})]})}function o(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`strong`]}),(0,i.jsx)(n,{strong:e,children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`italic`]}),(0,i.jsx)(n,{italic:e,children:`Aurora Studio`})]})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`underline`]}),(0,i.jsx)(n,{underline:e,children:`Aurora Studio`})]})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`delete`]}),(0,i.jsx)(n,{delete:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`code`]}),(0,i.jsx)(n,{code:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`mark`]}),(0,i.jsx)(n,{mark:e,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`keyboard`]}),(0,i.jsx)(n,{keyboard:e,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{disabled:e,children:`Aurora Studio`})]})}function m(){return(0,i.jsx)(n,{copyable:!0,children:`Aurora Studio`})}function h(){return(0,i.jsx)(n,{editable:!0,children:`Aurora Studio`})}function g(){return(0,i.jsx)(`div`,{style:{maxWidth:120},children:(0,i.jsx)(n,{ellipsis:{rows:1,expandable:!0},children:`Aurora Studio · Design systems and component documentation`})})}function _(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function v(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{className:`studio-accent`,children:`Aurora Studio`})]})}function y(){return(0,i.jsx)(n,{style:{color:`rebeccapurple`},children:`Aurora Studio`})}var b=[{prop:`type`,Demo:a,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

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
      <Text type={choices[choice]}>Aurora Studio</Text>
    </>
  );
}`},{prop:`strong`,Demo:o,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        strong
      </label>
      <Text strong={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`italic`,Demo:s,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        italic
      </label>
      <Text italic={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`underline`,Demo:c,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        underline
      </label>
      <Text underline={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`delete`,Demo:l,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        delete
      </label>
      <Text delete={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`code`,Demo:u,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        code
      </label>
      <Text code={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`mark`,Demo:d,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        mark
      </label>
      <Text mark={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`keyboard`,Demo:f,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        keyboard
      </label>
      <Text keyboard={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`disabled`,Demo:p,code:`import { useState } from 'react';
import { Text } from 'atelier-ui/typography';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Text disabled={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`copyable`,Demo:m,code:`import { Text } from 'atelier-ui/typography';

export default function CopyableExample() {
  return <Text copyable>Aurora Studio</Text>;
}`},{prop:`editable`,Demo:h,code:`import { Text } from 'atelier-ui/typography';

export default function EditableExample() {
  return <Text editable>Aurora Studio</Text>;
}`},{prop:`ellipsis`,Demo:g,code:`import { Text } from 'atelier-ui/typography';

export default function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Text ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Text>
    </div>
  );
}`},{prop:`children`,Demo:_,code:`import { Text } from 'atelier-ui/typography';

export default function ChildrenExample() {
  return (
    <Text>
      <strong>Aurora Studio</strong>
    </Text>
  );
}`},{prop:`className`,Demo:v,code:`import { Text } from 'atelier-ui/typography';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Text className="studio-accent">Aurora Studio</Text>
    </>
  );
}`},{prop:`style`,Demo:y,code:`import { Text } from 'atelier-ui/typography';

export default function StyleExample() {
  return <Text style={{ color: 'rebeccapurple' }}>Aurora Studio</Text>;
}`}];export{b as default};