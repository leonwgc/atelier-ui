import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{W as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){return(0,s.jsx)(a,{title:`Project settings`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function l(){return(0,s.jsx)(a,{title:`Remove Aurora?`,description:`Aurora Studio`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function u(){return(0,s.jsx)(a,{title:`Remove Aurora?`,icon:`✦`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function d(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{title:`Remove Aurora?`,onConfirm:()=>t(`onConfirm`),children:(0,s.jsx)(n,{type:`button`,children:`Studio`})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{title:`Remove Aurora?`,onCancel:()=>t(`onCancel`),children:(0,s.jsx)(n,{type:`button`,children:`Studio`})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){return(0,s.jsx)(a,{title:`Remove Aurora?`,okText:`Publish`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function m(){return(0,s.jsx)(a,{title:`Remove Aurora?`,cancelText:`Keep draft`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function h(){let e=[`danger`,`primary`],[t,i]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`okType`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,s.jsx)(a,{title:`Remove Aurora?`,okType:e[t],children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function g(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showCancel`}),(0,s.jsx)(a,{title:`Remove Aurora?`,showCancel:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function _(){return(0,s.jsx)(a,{title:`Remove Aurora?`,onConfirm:async()=>{throw Error(`Offline`)},errorText:`Please retry`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function v(){return(0,s.jsx)(a,{title:`Remove Aurora?`,children:(0,s.jsx)(`strong`,{children:`Aurora Studio`})})}function y(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{title:`Remove Aurora?`,className:`studio-accent`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function b(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,s.jsx)(a,{title:`Remove Aurora?`,disabled:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function x(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{title:`Remove Aurora?`,onOpenChange:t,open:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function S(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`defaultOpen`}),(0,s.jsx)(a,{title:`Remove Aurora?`,defaultOpen:e,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function C(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{title:`Remove Aurora?`,onOpenChange:e=>t(JSON.stringify(e)),children:(0,s.jsx)(n,{type:`button`,children:`Studio`})}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function w(){let e=[`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-start`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,i]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,s.jsx)(a,{title:`Remove Aurora?`,placement:e[t],children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function T(){return(0,s.jsx)(a,{title:`Remove Aurora?`,mouseEnterDelay:650,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function E(){return(0,s.jsx)(a,{title:`Remove Aurora?`,mouseLeaveDelay:900,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}function D(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{title:`Remove Aurora?`,overlayClassName:`studio-popup`,children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})]})}function O(){return(0,s.jsx)(a,{title:`Remove Aurora?`,overlayStyle:{border:`2px solid rebeccapurple`},children:(0,s.jsx)(n,{type:`button`,children:`Studio`})})}var k=[{prop:`title`,Demo:c,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function TitleExample() {
  return (
    <Popconfirm title="Project settings">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`description`,Demo:l,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function DescriptionExample() {
  return (
    <Popconfirm title="Remove Aurora?" description="Aurora Studio">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`icon`,Demo:u,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function IconExample() {
  return (
    <Popconfirm title="Remove Aurora?" icon="✦">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`onConfirm`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OnConfirmExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onConfirm={() => setResult('onConfirm')}>
        <Button type="button">Studio</Button>
      </Popconfirm>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onCancel`,Demo:f,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OnCancelExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onCancel={() => setResult('onCancel')}>
        <Button type="button">Studio</Button>
      </Popconfirm>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`okText`,Demo:p,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OkTextExample() {
  return (
    <Popconfirm title="Remove Aurora?" okText="Publish">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`cancelText`,Demo:m,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function CancelTextExample() {
  return (
    <Popconfirm title="Remove Aurora?" cancelText="Keep draft">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`okType`,Demo:h,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OkTypeExample() {
  const choices = ['danger', 'primary'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="okType"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Popconfirm title="Remove Aurora?" okType={choices[choice]}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`showCancel`,Demo:g,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function ShowCancelExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showCancel
      </Checkbox>
      <Popconfirm title="Remove Aurora?" showCancel={enabled}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`errorText`,Demo:_,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function ErrorTextExample() {
  return (
    <Popconfirm
      title="Remove Aurora?"
      onConfirm={async () => {
        throw new Error('Offline');
      }}
      errorText="Please retry"
    >
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`children`,Demo:v,code:`import { Popconfirm } from 'atelier-ui/popconfirm';

export default function ChildrenExample() {
  return (
    <Popconfirm title="Remove Aurora?">
      <strong>Aurora Studio</strong>
    </Popconfirm>
  );
}`},{prop:`className`,Demo:y,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popconfirm title="Remove Aurora?" className="studio-accent">
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`disabled`,Demo:b,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Popconfirm title="Remove Aurora?" disabled={enabled}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`open`,Demo:x,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Popconfirm title="Remove Aurora?" onOpenChange={setShown} open={shown}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`defaultOpen`,Demo:S,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Checkbox } from 'atelier-ui/checkbox';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        defaultOpen
      </Checkbox>
      <Popconfirm title="Remove Aurora?" defaultOpen={enabled}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`onOpenChange`,Demo:C,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <Button type="button">Studio</Button>
      </Popconfirm>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:w,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Select } from 'atelier-ui/select';
import { Popconfirm } from 'atelier-ui/popconfirm';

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
      <Popconfirm title="Remove Aurora?" placement={choices[choice]}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`mouseEnterDelay`,Demo:T,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function MouseEnterDelayExample() {
  return (
    <Popconfirm title="Remove Aurora?" mouseEnterDelay={650}>
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`mouseLeaveDelay`,Demo:E,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function MouseLeaveDelayExample() {
  return (
    <Popconfirm title="Remove Aurora?" mouseLeaveDelay={900}>
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`},{prop:`overlayClassName`,Demo:D,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popconfirm title="Remove Aurora?" overlayClassName="studio-popup">
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}`},{prop:`overlayStyle`,Demo:O,code:`import { Button } from 'atelier-ui/button';
import { Popconfirm } from 'atelier-ui/popconfirm';

export default function OverlayStyleExample() {
  return (
    <Popconfirm title="Remove Aurora?" overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}`}];export{k as default};