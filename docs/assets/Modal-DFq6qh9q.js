import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Modal-CKO7dm28.js";import{t as r}from"./Button-QIkGqfpk.js";import{t as i}from"./Checkbox-DoQbb7DP.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),children:`Aurora Studio`})]})}function c(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Project settings`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),children:`Aurora Studio`})]})}function l(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),description:`Aurora Studio`,children:`Aurora Studio`})]})}function u(){let[e,t]=(0,a.useState)(!1),[i,s]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>{t(!1),s(`onClose`)},onOk:()=>t(!1),children:`Aurora Studio`}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:i||`—`})]})}function d(){let[e,t]=(0,a.useState)(!1),[i,s]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>{t(!1),s(`onOk`)},children:`Aurora Studio`}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:i||`—`})]})}function f(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),okText:`Publish`,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),cancelText:`Keep draft`,children:`Aurora Studio`})]})}function m(){let[e,t]=(0,a.useState)(!1),[s,c]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(i,{checked:s,onChange:e=>c(e.target.checked),children:`confirmLoading`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),confirmLoading:s,children:`Aurora Studio`})]})}function h(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),footer:(0,o.jsx)(`small`,{children:`Aurora Studio`}),children:`Aurora Studio`})]})}function g(){let[e,t]=(0,a.useState)(!1),[s,c]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(i,{checked:s,onChange:e=>c(e.target.checked),children:`maskClosable`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),maskClosable:s,children:`Aurora Studio`})]})}function _(){let[e,t]=(0,a.useState)(!1),[s,c]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(i,{checked:s,onChange:e=>c(e.target.checked),children:`closeOnEscape`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),closeOnEscape:s,children:`Aurora Studio`})]})}function v(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),width:320,children:`Aurora Studio`})]})}function y(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,o.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})]})}var b=[{prop:`open`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal title="Projects" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`title`,Demo:c,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function TitleExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal title="Project settings" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`description`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function DescriptionExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        description="Aurora Studio"
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`onClose`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function OnCloseExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => {
          setOpen(false);
          setResult('onClose');
        }}
        onOk={() => setOpen(false)}
      >
        Aurora Studio
      </Modal>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onOk`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function OnOkExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => {
          setOpen(false);
          setResult('onOk');
        }}
      >
        Aurora Studio
      </Modal>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`okText`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function OkTextExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        okText="Publish"
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`cancelText`,Demo:p,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function CancelTextExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        cancelText="Keep draft"
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`confirmLoading`,Demo:m,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Modal } from 'atelier-ui/modal';

export default function ConfirmLoadingExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        confirmLoading
      </Checkbox>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        confirmLoading={enabled}
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`footer`,Demo:h,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function FooterExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        footer={<small>Aurora Studio</small>}
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`maskClosable`,Demo:g,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Modal } from 'atelier-ui/modal';

export default function MaskClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        maskClosable
      </Checkbox>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        maskClosable={enabled}
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`closeOnEscape`,Demo:_,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Modal } from 'atelier-ui/modal';

export default function CloseOnEscapeExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closeOnEscape
      </Checkbox>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        closeOnEscape={enabled}
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`width`,Demo:v,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function WidthExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        width={320}
      >
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`children`,Demo:y,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Modal } from 'atelier-ui/modal';

export default function ChildrenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal title="Projects" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Modal>
    </>
  );
}`}];export{b as default};