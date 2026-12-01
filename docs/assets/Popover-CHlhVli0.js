import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{t as a}from"./Popover-Cuhc9OMW.js";var o=e(),s=t();function c(){return(0,s.jsx)(a,{content:(0,s.jsx)(`strong`,{children:`Aurora · Members`}),children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function l(){return(0,s.jsx)(a,{content:`Aurora Studio`,title:`Project settings`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function u(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`arrow`}),(0,s.jsx)(a,{content:`Aurora Studio`,arrow:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function d(){return(0,s.jsx)(a,{content:`Aurora Studio`,children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})}function f(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{content:`Aurora Studio`,className:`studio-accent`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function p(){let e=[`hover`,`click`,`focus`,`contextMenu`],[t,i]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`trigger`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,s.jsx)(a,{content:`Aurora Studio`,trigger:e[t],children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function m(){let e=[`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-start`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,i]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,s.jsx)(a,{content:`Aurora Studio`,placement:e[t],children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function h(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{content:`Aurora Studio`,onOpenChange:t,open:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function g(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`defaultOpen`}),(0,s.jsx)(a,{content:`Aurora Studio`,defaultOpen:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function _(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{content:`Aurora Studio`,onOpenChange:e=>t(JSON.stringify(e)),children:(0,s.jsx)(n,{type:`button`,children:`Studio`})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function v(){return(0,s.jsx)(a,{content:`Aurora Studio`,trigger:`hover`,mouseEnterDelay:650,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function y(){return(0,s.jsx)(a,{content:`Aurora Studio`,trigger:`hover`,mouseLeaveDelay:900,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function b(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,s.jsx)(a,{content:`Aurora Studio`,disabled:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function x(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{content:`Aurora Studio`,overlayClassName:`studio-popup`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function S(){return(0,s.jsx)(a,{content:`Aurora Studio`,overlayStyle:{border:`2px solid rebeccapurple`},children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}var C=[{prop:`content`,Demo:c,code:`import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function ContentExample() {
  return (
    <Popover content={<strong>Aurora · Members</strong>}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}`},{prop:`title`,Demo:l,code:`import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function TitleExample() {
  return (
    <Popover content="Aurora Studio" title="Project settings">
      <Button type="button">Studio</Button>
    </Popover>
  );
}`},{prop:`arrow`,Demo:u,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Popover } from 'atelier-ui/popover';

export default function ArrowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        arrow
      </Checkbox>
      <Popover content="Aurora Studio" arrow={enabled}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`children`,Demo:d,code:`import { Popover } from 'atelier-ui/popover';

export default function ChildrenExample() {
  return (
    <Popover content="Aurora Studio">
      <strong>Aurora Studio</strong>
    </Popover>
  );
}`},{prop:`className`,Demo:f,code:`import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popover content="Aurora Studio" className="studio-accent">
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`trigger`,Demo:p,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Popover } from 'atelier-ui/popover';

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
      <Popover content="Aurora Studio" trigger={choices[choice]}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`placement`,Demo:m,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Popover content="Aurora Studio" placement={choices[choice]}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`open`,Demo:h,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Popover content="Aurora Studio" onOpenChange={setShown} open={shown}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`defaultOpen`,Demo:g,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Popover } from 'atelier-ui/popover';

export default function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        defaultOpen
      </Checkbox>
      <Popover content="Aurora Studio" defaultOpen={enabled}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`onOpenChange`,Demo:_,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popover content="Aurora Studio" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <Button type="button">Studio</Button>
      </Popover>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`mouseEnterDelay`,Demo:v,code:`import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function MouseEnterDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseEnterDelay={650}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}`},{prop:`mouseLeaveDelay`,Demo:y,code:`import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function MouseLeaveDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseLeaveDelay={900}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}`},{prop:`disabled`,Demo:b,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Popover } from 'atelier-ui/popover';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Popover content="Aurora Studio" disabled={enabled}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`overlayClassName`,Demo:x,code:`import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popover content="Aurora Studio" overlayClassName="studio-popup">
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}`},{prop:`overlayStyle`,Demo:S,code:`import { Button } from 'atelier-ui/button';
import { Popover } from 'atelier-ui/popover';

export default function OverlayStyleExample() {
  return (
    <Popover content="Aurora Studio" overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}`}];export{C as default};