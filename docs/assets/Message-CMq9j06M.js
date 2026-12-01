import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{E as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!1),a=[`success`,`error`,`warning`,`info`],[o,s]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),(0,i.jsxs)(`label`,{children:[`type`,` `,(0,i.jsx)(`select`,{value:o,onChange:e=>s(Number(e.target.value)),children:a.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),e&&(0,i.jsx)(n,{content:`Saved`,onClose:()=>t(!1),type:a[o]})]})}function o(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,i.jsx)(n,{content:`Studio updated`,onClose:()=>t(!1)})]})}function s(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,i.jsx)(n,{content:`Saved`,onClose:()=>t(!1),duration:1500})]})}function c(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,i.jsx)(n,{content:`Saved`,onClose:()=>o(`onClose`)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:a||`—`})]})}var l=[{prop:`type`,Demo:a,code:`import { useState } from 'react';
import { Message } from 'atelier-ui/message';

export default function TypeExample() {
  const [visible, setVisible] = useState(false);
  const choices = ['success', 'error', 'warning', 'info'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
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
      {visible && <Message content="Saved" onClose={() => setVisible(false)} type={choices[choice]} />}
    </>
  );
}`},{prop:`content`,Demo:o,code:`import { useState } from 'react';
import { Message } from 'atelier-ui/message';

export default function ContentExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && <Message content="Studio updated" onClose={() => setVisible(false)} />}
    </>
  );
}`},{prop:`duration`,Demo:s,code:`import { useState } from 'react';
import { Message } from 'atelier-ui/message';

export default function DurationExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && <Message content="Saved" onClose={() => setVisible(false)} duration={1500} />}
    </>
  );
}`},{prop:`onClose`,Demo:c,code:`import { useState } from 'react';
import { Message } from 'atelier-ui/message';

export default function OnCloseExample() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && <Message content="Saved" onClose={() => setResult('onClose')} />}
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{l as default};