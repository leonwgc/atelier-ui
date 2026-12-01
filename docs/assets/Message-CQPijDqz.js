import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Message-CP2hKpe0.js";import{t as r}from"./Button-QIkGqfpk.js";import{t as i}from"./Select-K7f_PJyY.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(!1),s=[`success`,`error`,`warning`,`info`],[c,l]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),(0,o.jsx)(i,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:s.map((e,t)=>({label:String(e),value:String(t)})),value:String(c),onChange:e=>l(Number(e))}),e&&(0,o.jsx)(n,{content:`Saved`,onClose:()=>t(!1),type:s[c]})]})}function c(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,o.jsx)(n,{content:`Studio updated`,onClose:()=>t(!1)})]})}function l(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,o.jsx)(n,{content:`Saved`,onClose:()=>t(!1),duration:1500})]})}function u(){let[e,t]=(0,a.useState)(!1),[i,s]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,o.jsx)(n,{content:`Saved`,onClose:()=>s(`onClose`)}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:i||`—`})]})}var d=[{prop:`type`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Message } from 'atelier-ui/message';

export default function TypeExample() {
  const [visible, setVisible] = useState(false);
  const choices = ['success', 'error', 'warning', 'info'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      {visible && <Message content="Saved" onClose={() => setVisible(false)} type={choices[choice]} />}
    </>
  );
}`},{prop:`content`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Message } from 'atelier-ui/message';

export default function ContentExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Message content="Studio updated" onClose={() => setVisible(false)} />}
    </>
  );
}`},{prop:`duration`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Message } from 'atelier-ui/message';

export default function DurationExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Message content="Saved" onClose={() => setVisible(false)} duration={1500} />}
    </>
  );
}`},{prop:`onClose`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Message } from 'atelier-ui/message';

export default function OnCloseExample() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Message content="Saved" onClose={() => setResult('onClose')} />}
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{d as default};