import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{et as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(`15:30:00`);return(0,i.jsx)(n,{onChange:t,value:e})}function o(){return(0,i.jsx)(n,{defaultValue:`15:30:00`})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:`09:30:00`,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let e=[`HH:mm:ss`,`HH:mm`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`format`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`09:30:00`,format:e[t]})]})}function l(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,hourStep:3})}function u(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,minuteStep:15})}function d(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,format:`HH:mm:ss`,secondStep:15})}function f(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,disabledHours:()=>[0,1,2,3]})}function p(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,disabledMinutes:e=>e===9?[15,30]:[]})}function m(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,format:`HH:mm:ss`,disabledSeconds:()=>[0,15,30]})}function h(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,minTime:`09:00:00`})}function g(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,maxTime:`17:30:00`})}function _(){return(0,i.jsx)(n,{placeholder:`Aurora Studio`})}function v(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`09:30:00`,size:e[t]})]})}function y(){let e=[`warning`,`error`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`09:30:00`,status:e[t]})]})}function b(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,label:`Workspace`})}function x(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,hint:`Use a short name`})}function S(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,error:`A project name is required`})}function C(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{defaultValue:`09:30:00`,disabled:e})]})}function w(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowClear`]}),(0,i.jsx)(n,{defaultValue:`15:30:00`,allowClear:e})]})}function T(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showNow`]}),(0,i.jsx)(n,{defaultValue:`09:30:00`,showNow:e})]})}function E(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{defaultValue:`09:30:00`,onOpenChange:t,open:e})]})}function D(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:`09:30:00`,onOpenChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function O(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`09:30:00`,placement:e[t]})]})}function k(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{defaultValue:`09:30:00`,popupClassName:`studio-popup`})]})}function A(){return(0,i.jsx)(n,{defaultValue:`09:30:00`,popupStyle:{border:`2px solid rebeccapurple`}})}var j=[{prop:`value`,Demo:a,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function ValueExample() {
  const [value, setValue] = useState<string | null>('15:30:00');
  return <TimePicker onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:o,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DefaultValueExample() {
  return <TimePicker defaultValue="15:30:00" />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TimePicker defaultValue="09:30:00" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`format`,Demo:c,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function FormatExample() {
  const choices = ['HH:mm:ss', 'HH:mm'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        format{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <TimePicker defaultValue="09:30:00" format={choices[choice]} />
    </>
  );
}`},{prop:`hourStep`,Demo:l,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function HourStepExample() {
  return <TimePicker defaultValue="09:30:00" hourStep={3} />;
}`},{prop:`minuteStep`,Demo:u,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function MinuteStepExample() {
  return <TimePicker defaultValue="09:30:00" minuteStep={15} />;
}`},{prop:`secondStep`,Demo:d,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function SecondStepExample() {
  return <TimePicker defaultValue="09:30:00" format="HH:mm:ss" secondStep={15} />;
}`},{prop:`disabledHours`,Demo:f,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledHoursExample() {
  return <TimePicker defaultValue="09:30:00" disabledHours={() => [0, 1, 2, 3]} />;
}`},{prop:`disabledMinutes`,Demo:p,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledMinutesExample() {
  return <TimePicker defaultValue="09:30:00" disabledMinutes={(hour) => (hour === 9 ? [15, 30] : [])} />;
}`},{prop:`disabledSeconds`,Demo:m,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledSecondsExample() {
  return <TimePicker defaultValue="09:30:00" format="HH:mm:ss" disabledSeconds={() => [0, 15, 30]} />;
}`},{prop:`minTime`,Demo:h,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function MinTimeExample() {
  return <TimePicker defaultValue="09:30:00" minTime="09:00:00" />;
}`},{prop:`maxTime`,Demo:g,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function MaxTimeExample() {
  return <TimePicker defaultValue="09:30:00" maxTime="17:30:00" />;
}`},{prop:`placeholder`,Demo:_,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function PlaceholderExample() {
  return <TimePicker placeholder="Aurora Studio" />;
}`},{prop:`size`,Demo:v,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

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
      <TimePicker defaultValue="09:30:00" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:y,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function StatusExample() {
  const choices = ['warning', 'error'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <TimePicker defaultValue="09:30:00" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:b,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function LabelExample() {
  return <TimePicker defaultValue="09:30:00" label="Workspace" />;
}`},{prop:`hint`,Demo:x,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function HintExample() {
  return <TimePicker defaultValue="09:30:00" hint="Use a short name" />;
}`},{prop:`error`,Demo:S,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function ErrorExample() {
  return <TimePicker defaultValue="09:30:00" error="A project name is required" />;
}`},{prop:`disabled`,Demo:C,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <TimePicker defaultValue="09:30:00" disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:w,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
      <TimePicker defaultValue="15:30:00" allowClear={enabled} />
    </>
  );
}`},{prop:`showNow`,Demo:T,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function ShowNowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showNow
      </label>
      <TimePicker defaultValue="09:30:00" showNow={enabled} />
    </>
  );
}`},{prop:`open`,Demo:E,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <TimePicker defaultValue="09:30:00" onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:D,code:`import { useState } from 'react';
import { TimePicker } from 'atelier-ui/time-picker';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TimePicker defaultValue="09:30:00" onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:O,code:`import { useState } from 'react';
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
      <TimePicker defaultValue="09:30:00" placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:k,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <TimePicker defaultValue="09:30:00" popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:A,code:`import { TimePicker } from 'atelier-ui/time-picker';

export default function PopupStyleExample() {
  return <TimePicker defaultValue="09:30:00" popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`}];export{j as default};