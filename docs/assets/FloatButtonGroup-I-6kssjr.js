import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Tt as n,wt as r}from"./index-SovvIJ42.js";var i=e(),a=t();function o(){let e=[`square`,`circle`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[`shape`,` `,(0,a.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,a.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,a.jsx)(n,{inline:!0,trigger:`click`,shape:e[t],children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})]})}function s(){let e=[`primary`,`default`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[`type`,` `,(0,a.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,a.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,a.jsx)(n,{inline:!0,trigger:`click`,type:e[t],children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})]})}function c(){let e=[`hover`,`click`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[`trigger`,` `,(0,a.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,a.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,a.jsx)(n,{inline:!0,trigger:e[t],children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})]})}function l(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,a.jsx)(n,{inline:!0,trigger:`click`,onOpenChange:t,open:e,children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})]})}function u(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{inline:!0,trigger:`click`,onOpenChange:e=>t(JSON.stringify(e)),children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){return(0,a.jsx)(n,{inline:!0,trigger:`click`,icon:`✦`,children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})}function f(){return(0,a.jsx)(n,{inline:!0,trigger:`click`,closeIcon:`×`,children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})}function p(){return(0,a.jsx)(n,{inline:!0,trigger:`click`,description:`Aurora Studio`,children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})}function m(){return(0,a.jsx)(n,{inline:!0,trigger:`click`,tooltip:`Studio settings`,children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})}function h(){let e=[`right`,`top`,`bottom`,`left`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[`placement`,` `,(0,a.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,a.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,a.jsx)(n,{inline:!0,trigger:`click`,placement:e[t],children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})]})}function g(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[(0,a.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`inline`]}),(0,a.jsx)(n,{inline:e,trigger:`click`,children:(0,a.jsx)(r,{icon:`+`,tooltip:`Add`})})]})}function _(){return(0,a.jsx)(n,{inline:!0,trigger:`click`,children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}var v=[{prop:`shape`,Demo:o,code:`import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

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
      <FloatButtonGroup inline trigger="click" shape={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`type`,Demo:s,code:`import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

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
      <FloatButtonGroup inline trigger="click" type={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`trigger`,Demo:c,code:`import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function TriggerExample() {
  const choices = ['hover', 'click'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        trigger{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <FloatButtonGroup inline trigger={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`open`,Demo:l,code:`import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <FloatButtonGroup inline trigger="click" onOpenChange={setShown} open={shown}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`onOpenChange`,Demo:u,code:`import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <FloatButtonGroup inline trigger="click" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`icon`,Demo:d,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function IconExample() {
  return (
    <FloatButtonGroup inline trigger="click" icon="✦">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`closeIcon`,Demo:f,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function CloseIconExample() {
  return (
    <FloatButtonGroup inline trigger="click" closeIcon="×">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`description`,Demo:p,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function DescriptionExample() {
  return (
    <FloatButtonGroup inline trigger="click" description="Aurora Studio">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`tooltip`,Demo:m,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function TooltipExample() {
  return (
    <FloatButtonGroup inline trigger="click" tooltip="Studio settings">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`placement`,Demo:h,code:`import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function PlacementExample() {
  const choices = ['right', 'top', 'bottom', 'left'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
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
      <FloatButtonGroup inline trigger="click" placement={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`inline`,Demo:g,code:`import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function InlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        inline
      </label>
      <FloatButtonGroup inline={enabled} trigger="click">
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`children`,Demo:_,code:`import { FloatButtonGroup } from 'atelier-ui/float-button';

export default function ChildrenExample() {
  return (
    <FloatButtonGroup inline trigger="click">
      <strong>Aurora Studio</strong>
    </FloatButtonGroup>
  );
}`}];export{v as default};