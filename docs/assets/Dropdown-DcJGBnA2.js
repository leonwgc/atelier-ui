import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{at as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{key:`aurora`,label:`Aurora`},{key:`orion`,label:`Orion`}];function o(){return(0,i.jsx)(n,{items:[...a,{key:`closed`,label:`Archive`,disabled:!0}],children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onSelect:e=>t(e),children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showArrow`]}),(0,i.jsx)(n,{items:a,showArrow:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`matchTriggerWidth`]}),(0,i.jsx)(n,{items:a,matchTriggerWidth:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function u(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{items:a,menuClassName:`studio-popup`,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function d(){return(0,i.jsx)(n,{items:a,children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function f(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{items:a,className:`studio-accent`,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function p(){let e=[`hover`,`click`,`focus`,`contextMenu`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`trigger`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{items:a,trigger:e[t],children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function m(){let e=[`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-start`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{items:a,placement:e[t],children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function h(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{items:a,onOpenChange:t,open:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function g(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`defaultOpen`]}),(0,i.jsx)(n,{items:a,defaultOpen:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function _(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onOpenChange:e=>t(JSON.stringify(e)),children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function v(){return(0,i.jsx)(n,{items:a,trigger:`hover`,mouseEnterDelay:650,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function y(){return(0,i.jsx)(n,{items:a,trigger:`hover`,mouseLeaveDelay:900,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function b(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{items:a,disabled:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function x(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{items:a,overlayClassName:`studio-popup`,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function S(){return(0,i.jsx)(n,{items:a,overlayStyle:{border:`2px solid rebeccapurple`},children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}var C=[{prop:`items`,Demo:o,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function ItemsExample() {
  return (
    <Dropdown items={[...items, { key: 'closed', label: 'Archive', disabled: true }]}>
      <button type="button">Studio</button>
    </Dropdown>
  );
}`},{prop:`onSelect`,Demo:s,code:`import { useState } from 'react';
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
        <button type="button">Studio</button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`showArrow`,Demo:c,code:`import { useState } from 'react';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function ShowArrowExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showArrow
      </label>
      <Dropdown items={items} showArrow={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`matchTriggerWidth`,Demo:l,code:`import { useState } from 'react';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MatchTriggerWidthExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        matchTriggerWidth
      </label>
      <Dropdown items={items} matchTriggerWidth={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`menuClassName`,Demo:u,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MenuClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} menuClassName="studio-popup">
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`children`,Demo:d,code:`import { Dropdown } from 'atelier-ui/dropdown';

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
}`},{prop:`className`,Demo:f,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} className="studio-accent">
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`trigger`,Demo:p,code:`import { useState } from 'react';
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
      <Dropdown items={items} trigger={choices[choice]}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`placement`,Demo:m,code:`import { useState } from 'react';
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
      <Dropdown items={items} placement={choices[choice]}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`open`,Demo:h,code:`import { useState } from 'react';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <Dropdown items={items} onOpenChange={setShown} open={shown}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`defaultOpen`,Demo:g,code:`import { useState } from 'react';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        defaultOpen
      </label>
      <Dropdown items={items} defaultOpen={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`onOpenChange`,Demo:_,code:`import { useState } from 'react';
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
        <button type="button">Studio</button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`mouseEnterDelay`,Demo:v,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MouseEnterDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseEnterDelay={650}>
      <button type="button">Studio</button>
    </Dropdown>
  );
}`},{prop:`mouseLeaveDelay`,Demo:y,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function MouseLeaveDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseLeaveDelay={900}>
      <button type="button">Studio</button>
    </Dropdown>
  );
}`},{prop:`disabled`,Demo:b,code:`import { useState } from 'react';
import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Dropdown items={items} disabled={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`overlayClassName`,Demo:x,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} overlayClassName="studio-popup">
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}`},{prop:`overlayStyle`,Demo:S,code:`import { Dropdown } from 'atelier-ui/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export default function OverlayStyleExample() {
  return (
    <Dropdown items={items} overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <button type="button">Studio</button>
    </Dropdown>
  );
}`}];export{C as default};