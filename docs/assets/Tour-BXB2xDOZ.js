import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{O as a}from"./index-Ccf7y596.js";var o=e(),s=t(),c=[{title:`Studio`,description:`Aurora`},{title:`Members`,description:`Luna · Alex`}];function l(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:[...c,{title:`Publish`,description:`Ready to share`}],open:e,onClose:()=>t(!1),onFinish:()=>t(!1)})]})}function u(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1)})]})}function d(){let[e,t]=(0,o.useState)(!1),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>{t(!1),i(`onClose`)},onFinish:()=>t(!1)}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function f(){let[e,t]=(0,o.useState)(!1),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>{t(!1),i(`onFinish`)}}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function p(){let[e,t]=(0,o.useState)(!1),[r,i]=(0,o.useState)(1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),onChange:i,current:r})]})}function m(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),defaultCurrent:1})]})}function h(){let[e,t]=(0,o.useState)(!1),[r,i]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),onChange:e=>i(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:r||`—`})]})}function g(){let[e,t]=(0,o.useState)(!1),[r,l]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(i,{checked:r,onChange:e=>l(e.target.checked),children:`mask`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),mask:r})]})}function _(){let[e,t]=(0,o.useState)(!1),i=[`primary`,`default`],[l,u]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(r,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:i.map((e,t)=>({label:String(e),value:String(t)})),value:String(l),onChange:e=>u(Number(e))}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),type:i[l]})]})}function v(){let[e,t]=(0,o.useState)(!1),r=(0,o.useRef)(null),[c,l]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(n,{type:`button`,ref:r,children:`Studio`}),(0,s.jsx)(i,{checked:c,onChange:e=>l(e.target.checked),children:`arrow`}),(0,s.jsx)(a,{steps:[{title:`Studio`,target:r}],open:e,onClose:()=>t(!1),onFinish:()=>t(!1),arrow:c})]})}function y(){let[e,t]=(0,o.useState)(!1),r=(0,o.useRef)(null);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(n,{type:`button`,ref:r,children:`Studio`}),(0,s.jsx)(a,{steps:[{title:`Studio`,target:r}],open:e,onClose:()=>t(!1),onFinish:()=>t(!1),gap:16})]})}function b(){let[e,t]=(0,o.useState)(!1),r=(0,o.useRef)(null);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(n,{type:`button`,ref:r,children:`Studio`}),(0,s.jsx)(a,{steps:[{title:`Studio`,target:r}],open:e,onClose:()=>t(!1),onFinish:()=>t(!1),radius:16})]})}function x(){let[e,t]=(0,o.useState)(!1),[r,l]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(i,{checked:r,onChange:e=>l(e.target.checked),children:`closable`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),closable:r})]})}function S(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),indicatorsRender:(e,t)=>(0,s.jsxs)(`b`,{children:[e+1,` / `,t]})})]})}function C(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),zIndex:1400})]})}function w(){let[e,t]=(0,o.useState)(!1),r=(0,o.useRef)(null);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(n,{type:`button`,ref:r,children:`Studio`}),(0,s.jsx)(a,{steps:[{title:`Studio`,target:r}],open:e,onClose:()=>t(!1),onFinish:()=>t(!1),scrollIntoViewOptions:{block:`center`}})]})}function T(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open`}),(0,s.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{steps:c,open:e,onClose:()=>t(!1),onFinish:()=>t(!1),className:`studio-accent`})]})}var E=[{prop:`steps`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function StepsExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={[...steps, { title: 'Publish', description: 'Ready to share' }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
      />
    </>
  );
}`},{prop:`open`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour steps={steps} open={open} onClose={() => setOpen(false)} onFinish={() => setOpen(false)} />
    </>
  );
}`},{prop:`onClose`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function OnCloseExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => {
          setOpen(false);
          setResult('onClose');
        }}
        onFinish={() => setOpen(false)}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onFinish`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function OnFinishExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => {
          setOpen(false);
          setResult('onFinish');
        }}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`current`,Demo:p,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function CurrentExample() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(1);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        onChange={setValue}
        current={value}
      />
    </>
  );
}`},{prop:`defaultCurrent`,Demo:m,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function DefaultCurrentExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        defaultCurrent={1}
      />
    </>
  );
}`},{prop:`onChange`,Demo:h,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function OnChangeExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        onChange={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`mask`,Demo:g,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function MaskExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mask
      </Checkbox>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        mask={enabled}
      />
    </>
  );
}`},{prop:`type`,Demo:_,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function TypeExample() {
  const [open, setOpen] = useState(false);
  const choices = ['primary', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        type={choices[choice]}
      />
    </>
  );
}`},{prop:`arrow`,Demo:v,code:`import { useState, useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tour } from 'atelier-ui/tour';

export default function ArrowExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        arrow
      </Checkbox>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        arrow={enabled}
      />
    </>
  );
}`},{prop:`gap`,Demo:y,code:`import { useState, useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

export default function GapExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        gap={16}
      />
    </>
  );
}`},{prop:`radius`,Demo:b,code:`import { useState, useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

export default function RadiusExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        radius={16}
      />
    </>
  );
}`},{prop:`closable`,Demo:x,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function ClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closable
      </Checkbox>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        closable={enabled}
      />
    </>
  );
}`},{prop:`indicatorsRender`,Demo:S,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function IndicatorsRenderExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        indicatorsRender={(index, total) => (
          <b>
            {index + 1} / {total}
          </b>
        )}
      />
    </>
  );
}`},{prop:`zIndex`,Demo:C,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function ZIndexExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        zIndex={1400}
      />
    </>
  );
}`},{prop:`scrollIntoViewOptions`,Demo:w,code:`import { useState, useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

export default function ScrollIntoViewOptionsExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        scrollIntoViewOptions={{ block: 'center' }}
      />
    </>
  );
}`},{prop:`className`,Demo:T,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Tour } from 'atelier-ui/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export default function ClassNameExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        className="studio-accent"
      />
    </>
  );
}`}];export{E as default};