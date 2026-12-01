import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{J as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{content:(0,i.jsx)(`strong`,{children:`Aurora · Members`}),children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function o(){return(0,i.jsx)(n,{content:`Aurora Studio`,title:`Project settings`,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function s(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`arrow`]}),(0,i.jsx)(n,{content:`Aurora Studio`,arrow:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function c(){return(0,i.jsx)(n,{content:`Aurora Studio`,children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}function l(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{content:`Aurora Studio`,className:`studio-accent`,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function u(){let e=[`hover`,`click`,`focus`,`contextMenu`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`trigger`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{content:`Aurora Studio`,trigger:e[t],children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function d(){let e=[`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-start`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{content:`Aurora Studio`,placement:e[t],children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function f(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{content:`Aurora Studio`,onOpenChange:t,open:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`defaultOpen`]}),(0,i.jsx)(n,{content:`Aurora Studio`,defaultOpen:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function m(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{content:`Aurora Studio`,onOpenChange:e=>t(JSON.stringify(e)),children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function h(){return(0,i.jsx)(n,{content:`Aurora Studio`,trigger:`hover`,mouseEnterDelay:650,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function g(){return(0,i.jsx)(n,{content:`Aurora Studio`,trigger:`hover`,mouseLeaveDelay:900,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}function _(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{content:`Aurora Studio`,disabled:e,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function v(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{content:`Aurora Studio`,overlayClassName:`studio-popup`,children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})]})}function y(){return(0,i.jsx)(n,{content:`Aurora Studio`,overlayStyle:{border:`2px solid rebeccapurple`},children:(0,i.jsx)(`button`,{type:`button`,children:`Studio`})})}var b=[{prop:`content`,Demo:a,code:`import { Popover } from 'atelier-ui/popover';

export default function ContentExample() {
  return (
    <Popover content={<strong>Aurora · Members</strong>}>
      <button type="button">Studio</button>
    </Popover>
  );
}`},{prop:`title`,Demo:o,code:`import { Popover } from 'atelier-ui/popover';

export default function TitleExample() {
  return (
    <Popover content="Aurora Studio" title="Project settings">
      <button type="button">Studio</button>
    </Popover>
  );
}`},{prop:`arrow`,Demo:s,code:`import { useState } from 'react';
import { Popover } from 'atelier-ui/popover';

export default function ArrowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        arrow
      </label>
      <Popover content="Aurora Studio" arrow={enabled}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`children`,Demo:c,code:`import { Popover } from 'atelier-ui/popover';

export default function ChildrenExample() {
  return (
    <Popover content="Aurora Studio">
      <strong>Aurora Studio</strong>
    </Popover>
  );
}`},{prop:`className`,Demo:l,code:`import { Popover } from 'atelier-ui/popover';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popover content="Aurora Studio" className="studio-accent">
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`trigger`,Demo:u,code:`import { useState } from 'react';
import { Popover } from 'atelier-ui/popover';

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
      <Popover content="Aurora Studio" trigger={choices[choice]}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`placement`,Demo:d,code:`import { useState } from 'react';
import { Popover } from 'atelier-ui/popover';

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
      <Popover content="Aurora Studio" placement={choices[choice]}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`open`,Demo:f,code:`import { useState } from 'react';
import { Popover } from 'atelier-ui/popover';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <Popover content="Aurora Studio" onOpenChange={setShown} open={shown}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`defaultOpen`,Demo:p,code:`import { useState } from 'react';
import { Popover } from 'atelier-ui/popover';

export default function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        defaultOpen
      </label>
      <Popover content="Aurora Studio" defaultOpen={enabled}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`onOpenChange`,Demo:m,code:`import { useState } from 'react';
import { Popover } from 'atelier-ui/popover';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popover content="Aurora Studio" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <button type="button">Studio</button>
      </Popover>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`mouseEnterDelay`,Demo:h,code:`import { Popover } from 'atelier-ui/popover';

export default function MouseEnterDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseEnterDelay={650}>
      <button type="button">Studio</button>
    </Popover>
  );
}`},{prop:`mouseLeaveDelay`,Demo:g,code:`import { Popover } from 'atelier-ui/popover';

export default function MouseLeaveDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseLeaveDelay={900}>
      <button type="button">Studio</button>
    </Popover>
  );
}`},{prop:`disabled`,Demo:_,code:`import { useState } from 'react';
import { Popover } from 'atelier-ui/popover';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Popover content="Aurora Studio" disabled={enabled}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`overlayClassName`,Demo:v,code:`import { Popover } from 'atelier-ui/popover';

export default function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popover content="Aurora Studio" overlayClassName="studio-popup">
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}`},{prop:`overlayStyle`,Demo:y,code:`import { Popover } from 'atelier-ui/popover';

export default function OverlayStyleExample() {
  return (
    <Popover content="Aurora Studio" overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <button type="button">Studio</button>
    </Popover>
  );
}`}];export{b as default};