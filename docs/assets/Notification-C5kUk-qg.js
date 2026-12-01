import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{T as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,i.jsx)(n,{title:`Project settings`,onClose:()=>t(!1)})]})}function o(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,i.jsx)(n,{title:`Project saved`,onClose:()=>t(!1),description:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!1),a=[`success`,`error`,`warning`,`info`],[o,s]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),(0,i.jsxs)(`label`,{children:[`type`,` `,(0,i.jsx)(`select`,{value:o,onChange:e=>s(Number(e.target.value)),children:a.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),e&&(0,i.jsx)(n,{title:`Project saved`,onClose:()=>t(!1),type:a[o]})]})}function c(){let[e,t]=(0,r.useState)(!1),a=[`bottom-left`,`top-right`,`bottom-right`,`top-left`],[o,s]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:o,onChange:e=>s(Number(e.target.value)),children:a.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),e&&(0,i.jsx)(n,{title:`Project saved`,onClose:()=>t(!1),placement:a[o]})]})}function l(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,i.jsx)(n,{title:`Project saved`,onClose:()=>{t(!1),o(`onClose`)}}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:a||`—`})]})}var u=[{prop:`title`,Demo:a,code:`import { useState } from 'react';
import { Notification } from 'atelier-ui/notification';

export default function TitleExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && <Notification title="Project settings" onClose={() => setVisible(false)} />}
    </>
  );
}`},{prop:`description`,Demo:o,code:`import { useState } from 'react';
import { Notification } from 'atelier-ui/notification';

export default function DescriptionExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} description="Aurora Studio" />
      )}
    </>
  );
}`},{prop:`type`,Demo:s,code:`import { useState } from 'react';
import { Notification } from 'atelier-ui/notification';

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
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} type={choices[choice]} />
      )}
    </>
  );
}`},{prop:`placement`,Demo:c,code:`import { useState } from 'react';
import { Notification } from 'atelier-ui/notification';

export default function PlacementExample() {
  const [visible, setVisible] = useState(false);
  const choices = ['bottom-left', 'top-right', 'bottom-right', 'top-left'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      <label>
        placement{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} placement={choices[choice]} />
      )}
    </>
  );
}`},{prop:`onClose`,Demo:l,code:`import { useState } from 'react';
import { Notification } from 'atelier-ui/notification';

export default function OnCloseExample() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && (
        <Notification
          title="Project saved"
          onClose={() => {
            setVisible(false);
            setResult('onClose');
          }}
        />
      )}
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{u as default};