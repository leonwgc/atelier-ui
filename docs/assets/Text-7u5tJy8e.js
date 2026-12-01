import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{lt as i}from"./index-Ccf7y596.js";var a=e(),o=t(),{Text:s}=i;function c(){let e=[`success`,`secondary`,`danger`,`warning`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(s,{type:e[t],children:`Aurora Studio`})]})}function l(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`strong`}),(0,o.jsx)(s,{strong:e,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`italic`}),(0,o.jsx)(s,{italic:e,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`underline`}),(0,o.jsx)(s,{underline:e,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`delete`}),(0,o.jsx)(s,{delete:e,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`code`}),(0,o.jsx)(s,{code:e,children:`Aurora Studio`})]})}function m(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`mark`}),(0,o.jsx)(s,{mark:e,children:`Aurora Studio`})]})}function h(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`keyboard`}),(0,o.jsx)(s,{keyboard:e,children:`Aurora Studio`})]})}function g(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(s,{disabled:e,children:`Aurora Studio`})]})}function _(){return(0,o.jsx)(s,{copyable:!0,children:`Aurora Studio`})}function v(){return(0,o.jsx)(s,{editable:!0,children:`Aurora Studio`})}function y(){return(0,o.jsx)(`div`,{style:{maxWidth:120},children:(0,o.jsx)(s,{ellipsis:{rows:1,expandable:!0},children:`Aurora Studio · Design systems and component documentation`})})}function b(){return(0,o.jsx)(s,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}function x(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsx)(s,{className:`studio-accent`,children:`Aurora Studio`})]})}function S(){return(0,o.jsx)(s,{style:{color:`rebeccapurple`},children:`Aurora Studio`})}var C=[{prop:`type`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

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
      <Text type={choices[choice]}>Aurora Studio</Text>
    </>
  );
}`},{prop:`strong`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        strong
      </Checkbox>
      <Text strong={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`italic`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        italic
      </Checkbox>
      <Text italic={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`underline`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        underline
      </Checkbox>
      <Text underline={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`delete`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        delete
      </Checkbox>
      <Text delete={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`code`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        code
      </Checkbox>
      <Text code={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`mark`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mark
      </Checkbox>
      <Text mark={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`keyboard`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        keyboard
      </Checkbox>
      <Text keyboard={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`disabled`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Text disabled={enabled}>Aurora Studio</Text>
    </>
  );
}`},{prop:`copyable`,Demo:_,code:`import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function CopyableExample() {
  return <Text copyable>Aurora Studio</Text>;
}`},{prop:`editable`,Demo:v,code:`import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function EditableExample() {
  return <Text editable>Aurora Studio</Text>;
}`},{prop:`ellipsis`,Demo:y,code:`import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Text ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Text>
    </div>
  );
}`},{prop:`children`,Demo:b,code:`import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function ChildrenExample() {
  return (
    <Text>
      <strong>Aurora Studio</strong>
    </Text>
  );
}`},{prop:`className`,Demo:x,code:`import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Text className="studio-accent">Aurora Studio</Text>
    </>
  );
}`},{prop:`style`,Demo:S,code:`import { Typography } from 'atelier-ui/typography';

const { Text } = Typography;

export default function StyleExample() {
  return <Text style={{ color: 'rebeccapurple' }}>Aurora Studio</Text>;
}`}];export{C as default};