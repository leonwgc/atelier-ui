import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{Z as a}from"./index-Ccf7y596.js";var o=e(),s=t(),c=[{key:`aurora`,label:`Aurora`},{key:`orion`,label:`Orion`}];function l(){return(0,s.jsx)(a,{items:[...c,{key:`closed`,label:`Archive`,disabled:!0}],children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function u(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{items:c,onSelect:e=>t(e),children:(0,s.jsx)(n,{type:`button`,children:`Studio`})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showArrow`}),(0,s.jsx)(a,{items:c,showArrow:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function f(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`matchTriggerWidth`}),(0,s.jsx)(a,{items:c,matchTriggerWidth:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function p(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{items:c,menuClassName:`studio-popup`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function m(){return(0,s.jsx)(a,{items:c,children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})}function h(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{items:c,className:`studio-accent`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function g(){let e=[`hover`,`click`,`focus`,`contextMenu`],[t,i]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`trigger`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,s.jsx)(a,{items:c,trigger:e[t],children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function _(){let e=[`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-start`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,i]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,s.jsx)(a,{items:c,placement:e[t],children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function v(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{items:c,onOpenChange:t,open:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function y(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`defaultOpen`}),(0,s.jsx)(a,{items:c,defaultOpen:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function b(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{items:c,onOpenChange:e=>t(JSON.stringify(e)),children:(0,s.jsx)(n,{type:`button`,children:`Studio`})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function x(){return(0,s.jsx)(a,{items:c,trigger:`hover`,mouseEnterDelay:650,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function S(){return(0,s.jsx)(a,{items:c,trigger:`hover`,mouseLeaveDelay:900,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function C(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,s.jsx)(a,{items:c,disabled:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function w(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{items:c,overlayClassName:`studio-popup`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function T(){return(0,s.jsx)(a,{items:c,overlayStyle:{border:`2px solid rebeccapurple`},children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}var E=[{prop:`items`,Demo:l,code:`import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function ItemsExample() {
  return (
    <Dropdown items={[...items, { key: 'closed', label: 'Archive', disabled: true }]}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}`},{prop:`onSelect`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Dropdown items={items} onSelect={(key) => setResult(key)}>
        <Button type="button">Studio</Button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`showArrow`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function ShowArrowExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showArrow
      </Checkbox>
      <Dropdown items={items} showArrow={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`matchTriggerWidth`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MatchTriggerWidthExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        matchTriggerWidth
      </Checkbox>
      <Dropdown items={items} matchTriggerWidth={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`menuClassName`,Demo:p,code:`import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MenuClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} menuClassName="studio-popup">
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`children`,Demo:m,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function ChildrenExample() {
  return (
    <Dropdown items={items}>
      <strong>Aurora Studio</strong>
    </Dropdown>
  );
}`},{prop:`className`,Demo:h,code:`import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} className="studio-accent">
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`trigger`,Demo:g,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function TriggerExample() {
  const choices = ['hover', 'click', 'focus', 'contextMenu'] as const;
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
      <Dropdown items={items} trigger={choices[choice]}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`placement`,Demo:_,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function PlacementExample() {
  const choices = [
    'top',
    'bottom',
    'left',
    'right',
    'bottom-start',
    'bottom-end',
    'top-start',
    'top-end',
    'right-start',
    'right-end',
    'left-start',
    'left-end',
  ] as const;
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
      <Dropdown items={items} placement={choices[choice]}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`open`,Demo:v,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Dropdown items={items} onOpenChange={setShown} open={shown}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`defaultOpen`,Demo:y,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        defaultOpen
      </Checkbox>
      <Dropdown items={items} defaultOpen={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`onOpenChange`,Demo:b,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Dropdown items={items} onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <Button type="button">Studio</Button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`mouseEnterDelay`,Demo:x,code:`import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MouseEnterDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseEnterDelay={650}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}`},{prop:`mouseLeaveDelay`,Demo:S,code:`import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MouseLeaveDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseLeaveDelay={900}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}`},{prop:`disabled`,Demo:C,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Dropdown items={items} disabled={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`overlayClassName`,Demo:w,code:`import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} overlayClassName="studio-popup">
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}`},{prop:`overlayStyle`,Demo:T,code:`import { Button } from 'atelier-ui/button';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OverlayStyleExample() {
  return (
    <Dropdown items={items} overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}`}];export{E as default};