import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Input-e_5LVrFh.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{ft as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){return(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,icon:`✦`})}function l(){return(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,description:`Aurora Studio`})}function u(){let e=[`square`,`circle`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`shape`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,shape:e[t]})]})}function d(){let e=[`primary`,`default`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,type:e[t]})]})}function f(){let[e,t]=(0,o.useState)(`Aurora`),i=[`reset`,`submit`,`button`],[c,l]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`htmlType`,size:`sm`,options:i.map((e,t)=>({label:String(e),value:String(t)})),value:String(c),onChange:e=>l(Number(e))}),(0,s.jsxs)(`form`,{onReset:()=>t(`Aurora`),onSubmit:e=>e.preventDefault(),children:[(0,s.jsx)(n,{label:`Studio`,value:e,onChange:e=>t(e.target.value)}),(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,description:`Reset`,htmlType:i[c]})]})]})}function p(){return(0,s.jsx)(a,{inline:!0,tooltip:`Studio settings`})}function m(){return(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,href:`https://example.com/`})}function h(){return(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,href:`https://example.com/`,target:`_blank`})}function g(){return(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,badge:{count:3}})}function _(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`inline`}),(0,s.jsx)(a,{inline:e,tooltip:`Studio`})]})}function v(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{inline:!0,tooltip:`Studio`,onClick:()=>t(`onClick`)}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var y=[{prop:`icon`,Demo:c,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function IconExample() {
  return <FloatButton inline tooltip="Studio" icon="✦" />;
}`},{prop:`description`,Demo:l,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function DescriptionExample() {
  return <FloatButton inline tooltip="Studio" description="Aurora Studio" />;
}`},{prop:`shape`,Demo:u,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { FloatButton } from 'atelier-ui/float-button';

export default function ShapeExample() {
  const choices = ['square', 'circle'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="shape"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FloatButton inline tooltip="Studio" shape={choices[choice]} />
    </>
  );
}`},{prop:`type`,Demo:d,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { FloatButton } from 'atelier-ui/float-button';

export default function TypeExample() {
  const choices = ['primary', 'default'] as const;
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
      <FloatButton inline tooltip="Studio" type={choices[choice]} />
    </>
  );
}`},{prop:`htmlType`,Demo:f,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Input } from 'atelier-ui/input';
import { FloatButton } from 'atelier-ui/float-button';

export default function HtmlTypeExample() {
  const [studio, setStudio] = useState('Aurora');
  const choices = ['reset', 'submit', 'button'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="htmlType"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <form onReset={() => setStudio('Aurora')} onSubmit={event => event.preventDefault()}>
        <Input label="Studio" value={studio} onChange={event => setStudio(event.target.value)} />
        <FloatButton inline tooltip="Studio" description="Reset" htmlType={choices[choice]} />
      </form>
    </>
  );
}`},{prop:`tooltip`,Demo:p,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function TooltipExample() {
  return <FloatButton inline tooltip="Studio settings" />;
}`},{prop:`href`,Demo:m,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function HrefExample() {
  return <FloatButton inline tooltip="Studio" href="https://example.com/" />;
}`},{prop:`target`,Demo:h,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function TargetExample() {
  return <FloatButton inline tooltip="Studio" href="https://example.com/" target="_blank" />;
}`},{prop:`badge`,Demo:g,code:`import { FloatButton } from 'atelier-ui/float-button';

export default function BadgeExample() {
  return <FloatButton inline tooltip="Studio" badge={{ count: 3 }} />;
}`},{prop:`inline`,Demo:_,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { FloatButton } from 'atelier-ui/float-button';

export default function InlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        inline
      </Checkbox>
      <FloatButton inline={enabled} tooltip="Studio" />
    </>
  );
}`},{prop:`onClick`,Demo:v,code:`import { useState } from 'react';
import { FloatButton } from 'atelier-ui/float-button';

export default function OnClickExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <FloatButton inline tooltip="Studio" onClick={() => setResult('onClick')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{y as default};