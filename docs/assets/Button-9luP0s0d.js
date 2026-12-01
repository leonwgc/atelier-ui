import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{cn as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=[`primary`,`secondary`,`tertiary`,`danger`,`ghost`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`variant`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{variant:e[t],children:`Aurora Studio`})]})}function o(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{size:e[t],children:`Aurora Studio`})]})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`loading`]}),(0,i.jsx)(n,{loading:e,children:`Aurora Studio`})]})}function c(){return(0,i.jsx)(n,{icon:(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↗`}),children:`Aurora Studio`})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`fullWidth`]}),(0,i.jsx)(n,{fullWidth:e,children:`Aurora Studio`})]})}function u(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function d(){return(0,i.jsx)(n,{disabled:!0,children:`Aurora Studio`})}function f(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{onClick:()=>t(`onClick`),children:`Aurora Studio`}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var p=[{prop:`variant`,Demo:a,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';

export default function VariantExample() {
  const choices = ['primary', 'secondary', 'tertiary', 'danger', 'ghost'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        variant{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Button variant={choices[choice]}>Aurora Studio</Button>
    </>
  );
}`},{prop:`size`,Demo:o,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';

export default function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Button size={choices[choice]}>Aurora Studio</Button>
    </>
  );
}`},{prop:`loading`,Demo:s,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
      <Button loading={enabled}>Aurora Studio</Button>
    </>
  );
}`},{prop:`icon`,Demo:c,code:`import { Button } from 'atelier-ui/button';

export default function IconExample() {
  return <Button icon={<span aria-hidden="true">↗</span>}>Aurora Studio</Button>;
}`},{prop:`fullWidth`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';

export default function FullWidthExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        fullWidth
      </label>
      <Button fullWidth={enabled}>Aurora Studio</Button>
    </>
  );
}`},{prop:`children`,Demo:u,code:`import { Button } from 'atelier-ui/button';

export default function ChildrenExample() {
  return (
    <Button>
      <strong>Aurora Studio</strong>
    </Button>
  );
}`},{prop:`disabled`,Demo:d,code:`import { Button } from 'atelier-ui/button';

export default function DisabledExample() {
  return <Button disabled>Aurora Studio</Button>;
}`},{prop:`onClick`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';

export default function OnClickExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Button onClick={() => setResult('onClick')}>Aurora Studio</Button>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{p as default};