import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Notification-BImLzFIP.js";import{t as r}from"./Button-QIkGqfpk.js";import{t as i}from"./Select-K7f_PJyY.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,o.jsx)(n,{title:`Project settings`,onClose:()=>t(!1)})]})}function c(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,o.jsx)(n,{title:`Project saved`,onClose:()=>t(!1),description:`Aurora Studio`})]})}function l(){let[e,t]=(0,a.useState)(!1),s=[`success`,`error`,`warning`,`info`],[c,l]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),(0,o.jsx)(i,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:s.map((e,t)=>({label:String(e),value:String(t)})),value:String(c),onChange:e=>l(Number(e))}),e&&(0,o.jsx)(n,{title:`Project saved`,onClose:()=>t(!1),type:s[c]})]})}function u(){let[e,t]=(0,a.useState)(!1),s=[`bottom-left`,`top-right`,`bottom-right`,`top-left`],[c,l]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),(0,o.jsx)(i,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:s.map((e,t)=>({label:String(e),value:String(t)})),value:String(c),onChange:e=>l(Number(e))}),e&&(0,o.jsx)(n,{title:`Project saved`,onClose:()=>t(!1),placement:s[c]})]})}function d(){let[e,t]=(0,a.useState)(!1),[i,s]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Preview`}),e&&(0,o.jsx)(n,{title:`Project saved`,onClose:()=>{t(!1),s(`onClose`)}}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:i||`—`})]})}var f=[{prop:`title`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Notification } from 'atelier-ui/notification';

export default function TitleExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Notification title="Project settings" onClose={() => setVisible(false)} />}
    </>
  );
}`},{prop:`description`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Notification } from 'atelier-ui/notification';

export default function DescriptionExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} description="Aurora Studio" />
      )}
    </>
  );
}`},{prop:`type`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Notification } from 'atelier-ui/notification';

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
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} type={choices[choice]} />
      )}
    </>
  );
}`},{prop:`placement`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Notification } from 'atelier-ui/notification';

export default function PlacementExample() {
  const [visible, setVisible] = useState(false);
  const choices = ['bottom-left', 'top-right', 'bottom-right', 'top-left'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} placement={choices[choice]} />
      )}
    </>
  );
}`},{prop:`onClose`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Notification } from 'atelier-ui/notification';

export default function OnCloseExample() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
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
}`}];export{f as default};