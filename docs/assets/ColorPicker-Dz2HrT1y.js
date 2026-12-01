import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{W as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(`#27816a`);return(0,i.jsx)(n,{onChange:t,value:e})}function o(){return(0,i.jsx)(n,{defaultValue:`#27816a`})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:`#685cf6`,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:`#685cf6`,onChangeComplete:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){let e=[`rgb`,`hex`,`hsl`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`format`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`#685cf6`,format:e[t]})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showAlpha`]}),(0,i.jsx)(n,{defaultValue:`#685cf6`,showAlpha:e})]})}function d(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showText`]}),(0,i.jsx)(n,{defaultValue:`#685cf6`,showText:e})]})}function f(){return(0,i.jsx)(n,{defaultValue:`#685cf6`,presets:[`#685cf6`,`#27816a`,`#bb6323`]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{defaultValue:`#685cf6`,disabled:e})]})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowClear`]}),(0,i.jsx)(n,{defaultValue:`#27816a`,allowClear:e})]})}function h(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`#685cf6`,size:e[t]})]})}function g(){let e=[`warning`,`error`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`#685cf6`,status:e[t]})]})}function _(){return(0,i.jsx)(n,{defaultValue:`#685cf6`,label:`Workspace`})}function v(){return(0,i.jsx)(n,{defaultValue:`#685cf6`,hint:`Use a short name`})}function y(){return(0,i.jsx)(n,{defaultValue:`#685cf6`,error:`A project name is required`})}function b(){return(0,i.jsx)(n,{defaultValue:``,placeholder:`Aurora Studio`})}function x(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{defaultValue:`#685cf6`,onOpenChange:t,open:e})]})}function S(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{defaultValue:`#685cf6`,onOpenChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function C(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultValue:`#685cf6`,placement:e[t]})]})}function w(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{defaultValue:`#685cf6`,popupClassName:`studio-popup`})]})}function T(){return(0,i.jsx)(n,{defaultValue:`#685cf6`,popupStyle:{border:`2px solid rebeccapurple`}})}var E=[{prop:`value`,Demo:a,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function ValueExample() {
  const [value, setValue] = useState('#27816a');
  return <ColorPicker onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:o,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function DefaultValueExample() {
  return <ColorPicker defaultValue="#27816a" />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onChangeComplete`,Demo:c,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OnChangeCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onChangeComplete={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`format`,Demo:l,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function FormatExample() {
  const choices = ['rgb', 'hex', 'hsl'] as const;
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
      <ColorPicker defaultValue="#685cf6" format={choices[choice]} />
    </>
  );
}`},{prop:`showAlpha`,Demo:u,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function ShowAlphaExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showAlpha
      </label>
      <ColorPicker defaultValue="#685cf6" showAlpha={enabled} />
    </>
  );
}`},{prop:`showText`,Demo:d,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function ShowTextExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showText
      </label>
      <ColorPicker defaultValue="#685cf6" showText={enabled} />
    </>
  );
}`},{prop:`presets`,Demo:f,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PresetsExample() {
  return <ColorPicker defaultValue="#685cf6" presets={['#685cf6', '#27816a', '#bb6323']} />;
}`},{prop:`disabled`,Demo:p,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <ColorPicker defaultValue="#685cf6" disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:m,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
      <ColorPicker defaultValue="#27816a" allowClear={enabled} />
    </>
  );
}`},{prop:`size`,Demo:h,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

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
      <ColorPicker defaultValue="#685cf6" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:g,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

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
      <ColorPicker defaultValue="#685cf6" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:_,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function LabelExample() {
  return <ColorPicker defaultValue="#685cf6" label="Workspace" />;
}`},{prop:`hint`,Demo:v,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function HintExample() {
  return <ColorPicker defaultValue="#685cf6" hint="Use a short name" />;
}`},{prop:`error`,Demo:y,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function ErrorExample() {
  return <ColorPicker defaultValue="#685cf6" error="A project name is required" />;
}`},{prop:`placeholder`,Demo:b,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PlaceholderExample() {
  return <ColorPicker defaultValue="" placeholder="Aurora Studio" />;
}`},{prop:`open`,Demo:x,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <ColorPicker defaultValue="#685cf6" onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:S,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:C,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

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
      <ColorPicker defaultValue="#685cf6" placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:w,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <ColorPicker defaultValue="#685cf6" popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:T,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PopupStyleExample() {
  return <ColorPicker defaultValue="#685cf6" popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`}];export{E as default};