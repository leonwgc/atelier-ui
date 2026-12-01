import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Qt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),children:`Aurora Studio`})]})}function o(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Project settings`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),description:`Aurora Studio`,children:`Aurora Studio`})]})}function c(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>{t(!1),o(`onClose`)},onOk:()=>t(!1),children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:a||`—`})]})}function l(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>{t(!1),o(`onOk`)},children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:a||`—`})]})}function u(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),okText:`Publish`,children:`Aurora Studio`})]})}function d(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),cancelText:`Keep draft`,children:`Aurora Studio`})]})}function f(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` `,`confirmLoading`]}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),confirmLoading:a,children:`Aurora Studio`})]})}function p(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),footer:(0,i.jsx)(`small`,{children:`Aurora Studio`}),children:`Aurora Studio`})]})}function m(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` `,`maskClosable`]}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),maskClosable:a,children:`Aurora Studio`})]})}function h(){let[e,t]=(0,r.useState)(!1),[a,o]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),` `,`closeOnEscape`]}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),closeOnEscape:a,children:`Aurora Studio`})]})}function g(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),width:320,children:`Aurora Studio`})]})}function _(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,i.jsx)(n,{title:`Projects`,open:e,onClose:()=>t(!1),onOk:()=>t(!1),children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})]})}var v=[{prop:`open`,Demo:a,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal title="Projects" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`title`,Demo:o,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function TitleExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal title="Project settings" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        Aurora Studio
      </Modal>
    </>
  );
}`},{prop:`description`,Demo:s,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function DescriptionExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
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
}`},{prop:`onClose`,Demo:c,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function OnCloseExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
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
}`},{prop:`onOk`,Demo:l,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function OnOkExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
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
}`},{prop:`okText`,Demo:u,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function OkTextExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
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
}`},{prop:`cancelText`,Demo:d,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function CancelTextExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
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
}`},{prop:`confirmLoading`,Demo:f,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function ConfirmLoadingExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        confirmLoading
      </label>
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
}`},{prop:`footer`,Demo:p,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function FooterExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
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
}`},{prop:`maskClosable`,Demo:m,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function MaskClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        maskClosable
      </label>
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
}`},{prop:`closeOnEscape`,Demo:h,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function CloseOnEscapeExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closeOnEscape
      </label>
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
}`},{prop:`width`,Demo:g,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function WidthExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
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
}`},{prop:`children`,Demo:_,code:`import { useState } from 'react';
import { Modal } from 'atelier-ui/modal';

export default function ChildrenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal title="Projects" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Modal>
    </>
  );
}`}];export{v as default};