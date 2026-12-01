import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{ft as a,pt as o}from"./index-Ccf7y596.js";var s=e(),c=t();function l(){let e=[`square`,`circle`],[t,n]=(0,s.useState)(0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{className:`prop-demo__choice`,label:`shape`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,c.jsx)(o,{inline:!0,trigger:`click`,shape:e[t],children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})]})}function u(){let e=[`primary`,`default`],[t,n]=(0,s.useState)(0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,c.jsx)(o,{inline:!0,trigger:`click`,type:e[t],children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})]})}function d(){let e=[`hover`,`click`],[t,n]=(0,s.useState)(0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{className:`prop-demo__choice`,label:`trigger`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,c.jsx)(o,{inline:!0,trigger:e[t],children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})]})}function f(){let[e,t]=(0,s.useState)(!1);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,c.jsx)(o,{inline:!0,trigger:`click`,onOpenChange:t,open:e,children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})]})}function p(){let[e,t]=(0,s.useState)(``);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{inline:!0,trigger:`click`,onOpenChange:e=>t(JSON.stringify(e)),children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})}),(0,c.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function m(){return(0,c.jsx)(o,{inline:!0,trigger:`click`,icon:`✦`,children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})}function h(){return(0,c.jsx)(o,{inline:!0,trigger:`click`,closeIcon:`×`,children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})}function g(){return(0,c.jsx)(o,{inline:!0,trigger:`click`,description:`Aurora Studio`,children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})}function _(){return(0,c.jsx)(o,{inline:!0,trigger:`click`,tooltip:`Studio settings`,children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})}function v(){let e=[`right`,`top`,`bottom`,`left`],[t,n]=(0,s.useState)(0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,c.jsx)(o,{inline:!0,trigger:`click`,placement:e[t],children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})]})}function y(){let[e,t]=(0,s.useState)(!0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`inline`}),(0,c.jsx)(o,{inline:e,trigger:`click`,children:(0,c.jsx)(a,{icon:`+`,tooltip:`Add`})})]})}function b(){return(0,c.jsx)(o,{inline:!0,trigger:`click`,children:(0,c.jsx)(`strong`,{children:`Aurora Studio`})})}var x=[{prop:`shape`,Demo:l,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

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
      <FloatButtonGroup inline trigger="click" shape={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`type`,Demo:u,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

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
      <FloatButtonGroup inline trigger="click" type={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`trigger`,Demo:d,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function TriggerExample() {
  const choices = ['hover', 'click'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="trigger"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FloatButtonGroup inline trigger={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`open`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <FloatButtonGroup inline trigger="click" onOpenChange={setShown} open={shown}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`onOpenChange`,Demo:p,code:`import { useState } from 'react';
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
}`},{prop:`icon`,Demo:m,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function IconExample() {
  return (
    <FloatButtonGroup inline trigger="click" icon="✦">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`closeIcon`,Demo:h,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function CloseIconExample() {
  return (
    <FloatButtonGroup inline trigger="click" closeIcon="×">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`description`,Demo:g,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function DescriptionExample() {
  return (
    <FloatButtonGroup inline trigger="click" description="Aurora Studio">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`tooltip`,Demo:_,code:`import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function TooltipExample() {
  return (
    <FloatButtonGroup inline trigger="click" tooltip="Studio settings">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}`},{prop:`placement`,Demo:v,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function PlacementExample() {
  const choices = ['right', 'top', 'bottom', 'left'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FloatButtonGroup inline trigger="click" placement={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`inline`,Demo:y,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { FloatButtonGroup, FloatButton } from 'atelier-ui/float-button';

export default function InlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        inline
      </Checkbox>
      <FloatButtonGroup inline={enabled} trigger="click">
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}`},{prop:`children`,Demo:b,code:`import { FloatButtonGroup } from 'atelier-ui/float-button';

export default function ChildrenExample() {
  return (
    <FloatButtonGroup inline trigger="click">
      <strong>Aurora Studio</strong>
    </FloatButtonGroup>
  );
}`}];export{x as default};