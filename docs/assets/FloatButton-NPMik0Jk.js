import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{wt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,icon:`✦`})}function o(){return(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,description:`Aurora Studio`})}function s(){let e=[`square`,`circle`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`shape`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,shape:e[t]})]})}function c(){let e=[`primary`,`default`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`type`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,type:e[t]})]})}function l(){let e=[`reset`,`submit`,`button`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`htmlType`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsxs)(`form`,{children:[(0,i.jsx)(`input`,{"aria-label":`Studio`,defaultValue:`Aurora`}),(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,description:`Reset`,htmlType:e[t]})]})]})}function u(){return(0,i.jsx)(n,{inline:!0,tooltip:`Studio settings`})}function d(){return(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,href:`https://example.com/`})}function f(){return(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,href:`https://example.com/`,target:`_blank`})}function p(){return(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,badge:{count:3}})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`inline`]}),(0,i.jsx)(n,{inline:e,tooltip:`Studio`})]})}function h(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{inline:!0,tooltip:`Studio`,onClick:()=>t(`onClick`)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var g=[{prop:`icon`,Demo:a,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function IconExample() {
  return <FloatButton inline tooltip="Studio" icon="✦" />;
}`},{prop:`description`,Demo:o,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function DescriptionExample() {
  return <FloatButton inline tooltip="Studio" description="Aurora Studio" />;
}`},{prop:`shape`,Demo:s,code:`import { useState } from 'react';
import { FloatButton } from 'atelier-ui/float-button';

export default function ShapeExample() {
  const choices = ['square', 'circle'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        shape{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <FloatButton inline tooltip="Studio" shape={choices[choice]} />
    </>
  );
}`},{prop:`type`,Demo:c,code:`import { useState } from 'react';
import { FloatButton } from 'atelier-ui/float-button';

export default function TypeExample() {
  const choices = ['primary', 'default'] as const;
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
      <FloatButton inline tooltip="Studio" type={choices[choice]} />
    </>
  );
}`},{prop:`htmlType`,Demo:l,code:`import { useState } from 'react';
import { FloatButton } from 'atelier-ui/float-button';

export default function HtmlTypeExample() {
  const choices = ['reset', 'submit', 'button'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        htmlType{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <form>
        <input aria-label="Studio" defaultValue="Aurora" />
        <FloatButton inline tooltip="Studio" description="Reset" htmlType={choices[choice]} />
      </form>
    </>
  );
}`},{prop:`tooltip`,Demo:u,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function TooltipExample() {
  return <FloatButton inline tooltip="Studio settings" />;
}`},{prop:`href`,Demo:d,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function HrefExample() {
  return <FloatButton inline tooltip="Studio" href="https://example.com/" />;
}`},{prop:`target`,Demo:f,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function TargetExample() {
  return <FloatButton inline tooltip="Studio" href="https://example.com/" target="_blank" />;
}`},{prop:`badge`,Demo:p,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function BadgeExample() {
  return <FloatButton inline tooltip="Studio" badge={{ count: 3 }} />;
}`},{prop:`inline`,Demo:m,code:`import { useState } from 'react';
import { FloatButton } from 'atelier-ui/float-button';

export default function InlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        inline
      </label>
      <FloatButton inline={enabled} tooltip="Studio" />
    </>
  );
}`},{prop:`onClick`,Demo:h,code:`import { useState } from 'react';
import { FloatButton } from 'atelier-ui/float-button';

export default function OnClickExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <FloatButton inline tooltip="Studio" onClick={() => setResult('onClick')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{g as default};