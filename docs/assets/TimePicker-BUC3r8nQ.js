import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{q as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){let[e,t]=(0,o.useState)(`15:30:00`);return(0,s.jsx)(a,{onChange:t,value:e})}function l(){return(0,s.jsx)(a,{defaultValue:`15:30:00`})}function u(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{defaultValue:`09:30:00`,onChange:e=>t(e??``)}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let e=[`HH:mm:ss`,`HH:mm`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`format`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`09:30:00`,format:e[t]})]})}function f(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,hourStep:3})}function p(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,minuteStep:15})}function m(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,format:`HH:mm:ss`,secondStep:15})}function h(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,disabledHours:()=>[0,1,2,3]})}function g(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,disabledMinutes:e=>e===9?[15,30]:[]})}function _(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,format:`HH:mm:ss`,disabledSeconds:()=>[0,15,30]})}function v(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,minTime:`09:00:00`})}function y(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,maxTime:`17:30:00`})}function b(){return(0,s.jsx)(a,{placeholder:`Aurora Studio`})}function x(){let e=[`lg`,`sm`,`md`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`09:30:00`,size:e[t]})]})}function S(){let e=[`warning`,`error`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`09:30:00`,status:e[t]})]})}function C(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,label:`Workspace`})}function w(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,hint:`Use a short name`})}function T(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,error:`A project name is required`})}function E(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,s.jsx)(a,{defaultValue:`09:30:00`,disabled:e})]})}function D(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`allowClear`}),(0,s.jsx)(a,{defaultValue:`15:30:00`,allowClear:e})]})}function O(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showNow`}),(0,s.jsx)(a,{defaultValue:`09:30:00`,showNow:e})]})}function k(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{defaultValue:`09:30:00`,onOpenChange:t,open:e})]})}function A(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{defaultValue:`09:30:00`,onOpenChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function j(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`09:30:00`,placement:e[t]})]})}function M(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{defaultValue:`09:30:00`,popupClassName:`studio-popup`})]})}function N(){return(0,s.jsx)(a,{defaultValue:`09:30:00`,popupStyle:{border:`2px solid rebeccapurple`}})}function P(){let[e,t]=(0,o.useState)(`09:30`);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{needConfirm:!0,label:`Meeting time`,value:e,onChange:t}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e})]})}var F=[{prop:`value`,Demo:c,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function ValueExample() {
  const [value, setValue] = useState<string | null>('15:30:00');
  return <TimePicker onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:l,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DefaultValueExample() {
  return <TimePicker defaultValue="15:30:00" />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TimePicker defaultValue="09:30:00" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`format`,Demo:d,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { TimePicker } from 'atelier-ui/time-picker';

export default function FormatExample() {
  const choices = ['HH:mm:ss', 'HH:mm'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="format"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <TimePicker defaultValue="09:30:00" format={choices[choice]} />
    </>
  );
}`},{prop:`hourStep`,Demo:f,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function HourStepExample() {
  return <TimePicker defaultValue="09:30:00" hourStep={3} />;
}`},{prop:`minuteStep`,Demo:p,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function MinuteStepExample() {
  return <TimePicker defaultValue="09:30:00" minuteStep={15} />;
}`},{prop:`secondStep`,Demo:m,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function SecondStepExample() {
  return <TimePicker defaultValue="09:30:00" format="HH:mm:ss" secondStep={15} />;
}`},{prop:`disabledHours`,Demo:h,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledHoursExample() {
  return <TimePicker defaultValue="09:30:00" disabledHours={() => [0, 1, 2, 3]} />;
}`},{prop:`disabledMinutes`,Demo:g,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledMinutesExample() {
  return <TimePicker defaultValue="09:30:00" disabledMinutes={(hour) => (hour === 9 ? [15, 30] : [])} />;
}`},{prop:`disabledSeconds`,Demo:_,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledSecondsExample() {
  return <TimePicker defaultValue="09:30:00" format="HH:mm:ss" disabledSeconds={() => [0, 15, 30]} />;
}`},{prop:`minTime`,Demo:v,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function MinTimeExample() {
  return <TimePicker defaultValue="09:30:00" minTime="09:00:00" />;
}`},{prop:`maxTime`,Demo:y,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function MaxTimeExample() {
  return <TimePicker defaultValue="09:30:00" maxTime="17:30:00" />;
}`},{prop:`placeholder`,Demo:b,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function PlaceholderExample() {
  return <TimePicker placeholder="Aurora Studio" />;
}`},{prop:`size`,Demo:x,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { TimePicker } from 'atelier-ui/time-picker';

export default function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <TimePicker defaultValue="09:30:00" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:S,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { TimePicker } from 'atelier-ui/time-picker';

export default function StatusExample() {
  const choices = ['warning', 'error'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <TimePicker defaultValue="09:30:00" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:C,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function LabelExample() {
  return <TimePicker defaultValue="09:30:00" label="Workspace" />;
}`},{prop:`hint`,Demo:w,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function HintExample() {
  return <TimePicker defaultValue="09:30:00" hint="Use a short name" />;
}`},{prop:`error`,Demo:T,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function ErrorExample() {
  return <TimePicker defaultValue="09:30:00" error="A project name is required" />;
}`},{prop:`disabled`,Demo:E,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <TimePicker defaultValue="09:30:00" disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:D,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TimePicker } from 'atelier-ui/time-picker';

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <TimePicker defaultValue="15:30:00" allowClear={enabled} />
    </>
  );
}`},{prop:`showNow`,Demo:O,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TimePicker } from 'atelier-ui/time-picker';

export default function ShowNowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showNow
      </Checkbox>
      <TimePicker defaultValue="09:30:00" showNow={enabled} />
    </>
  );
}`},{prop:`open`,Demo:k,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { TimePicker } from 'atelier-ui/time-picker';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <TimePicker defaultValue="09:30:00" onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:A,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TimePicker defaultValue="09:30:00" onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:j,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { TimePicker } from 'atelier-ui/time-picker';

export default function PlacementExample() {
  const choices = [
    'top-start',
    'top',
    'bottom',
    'left',
    'right',
    'bottom-start',
    'bottom-end',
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
      <TimePicker defaultValue="09:30:00" placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:M,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <TimePicker defaultValue="09:30:00" popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:N,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function PopupStyleExample() {
  return <TimePicker defaultValue="09:30:00" popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`},{prop:`needConfirm`,Demo:P,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function NeedConfirmExample() {
  const [value, setValue] = useState<string | null>('09:30');
  return <>
    <TimePicker needConfirm label="Meeting time" value={value} onChange={setValue} />
    <output aria-live="polite">{value}</output>
  </>;
}`}];export{F as default};