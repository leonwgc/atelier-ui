import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{V as a}from"./index-Ccf7y596.js";var o=e(),s=t();function c(){let[e,t]=(0,o.useState)(`#27816a`);return(0,s.jsx)(a,{onChange:t,value:e})}function l(){return(0,s.jsx)(a,{defaultValue:`#27816a`})}function u(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{defaultValue:`#685cf6`,onChange:e=>t(e??``)}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{defaultValue:`#685cf6`,onChangeComplete:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let e=[`rgb`,`hex`,`hsl`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`format`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`#685cf6`,format:e[t]})]})}function p(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showAlpha`}),(0,s.jsx)(a,{defaultValue:`#685cf6`,showAlpha:e})]})}function m(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showText`}),(0,s.jsx)(a,{defaultValue:`#685cf6`,showText:e})]})}function h(){return(0,s.jsx)(a,{defaultValue:`#685cf6`,presets:[`#685cf6`,`#27816a`,`#bb6323`]})}function g(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,s.jsx)(a,{defaultValue:`#685cf6`,disabled:e})]})}function _(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`allowClear`}),(0,s.jsx)(a,{defaultValue:`#27816a`,allowClear:e})]})}function v(){let e=[`lg`,`sm`,`md`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`#685cf6`,size:e[t]})]})}function y(){let e=[`warning`,`error`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`#685cf6`,status:e[t]})]})}function b(){return(0,s.jsx)(a,{defaultValue:`#685cf6`,label:`Workspace`})}function x(){return(0,s.jsx)(a,{defaultValue:`#685cf6`,hint:`Use a short name`})}function S(){return(0,s.jsx)(a,{defaultValue:`#685cf6`,error:`A project name is required`})}function C(){return(0,s.jsx)(a,{defaultValue:``,placeholder:`Aurora Studio`})}function w(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{defaultValue:`#685cf6`,onOpenChange:t,open:e})]})}function T(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{defaultValue:`#685cf6`,onOpenChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function E(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{defaultValue:`#685cf6`,placement:e[t]})]})}function D(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{defaultValue:`#685cf6`,popupClassName:`studio-popup`})]})}function O(){return(0,s.jsx)(a,{defaultValue:`#685cf6`,popupStyle:{border:`2px solid rebeccapurple`}})}var k=[{prop:`value`,Demo:c,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function ValueExample() {
  const [value, setValue] = useState('#27816a');
  return <ColorPicker onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:l,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function DefaultValueExample() {
  return <ColorPicker defaultValue="#27816a" />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onChangeComplete`,Demo:d,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OnChangeCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onChangeComplete={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`format`,Demo:f,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function FormatExample() {
  const choices = ['rgb', 'hex', 'hsl'] as const;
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
      <ColorPicker defaultValue="#685cf6" format={choices[choice]} />
    </>
  );
}`},{prop:`showAlpha`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function ShowAlphaExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showAlpha
      </Checkbox>
      <ColorPicker defaultValue="#685cf6" showAlpha={enabled} />
    </>
  );
}`},{prop:`showText`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function ShowTextExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showText
      </Checkbox>
      <ColorPicker defaultValue="#685cf6" showText={enabled} />
    </>
  );
}`},{prop:`presets`,Demo:h,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PresetsExample() {
  return <ColorPicker defaultValue="#685cf6" presets={['#685cf6', '#27816a', '#bb6323']} />;
}`},{prop:`disabled`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <ColorPicker defaultValue="#685cf6" disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:_,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <ColorPicker defaultValue="#27816a" allowClear={enabled} />
    </>
  );
}`},{prop:`size`,Demo:v,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { ColorPicker } from 'atelier-ui/color-picker';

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
      <ColorPicker defaultValue="#685cf6" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:y,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { ColorPicker } from 'atelier-ui/color-picker';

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
      <ColorPicker defaultValue="#685cf6" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:b,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function LabelExample() {
  return <ColorPicker defaultValue="#685cf6" label="Workspace" />;
}`},{prop:`hint`,Demo:x,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function HintExample() {
  return <ColorPicker defaultValue="#685cf6" hint="Use a short name" />;
}`},{prop:`error`,Demo:S,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function ErrorExample() {
  return <ColorPicker defaultValue="#685cf6" error="A project name is required" />;
}`},{prop:`placeholder`,Demo:C,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PlaceholderExample() {
  return <ColorPicker defaultValue="" placeholder="Aurora Studio" />;
}`},{prop:`open`,Demo:w,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <ColorPicker defaultValue="#685cf6" onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:T,code:`import { useState } from 'react';
import { ColorPicker } from 'atelier-ui/color-picker';

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:E,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <ColorPicker defaultValue="#685cf6" placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:D,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <ColorPicker defaultValue="#685cf6" popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:O,code:`import { ColorPicker } from 'atelier-ui/color-picker';

export default function PopupStyleExample() {
  return <ColorPicker defaultValue="#685cf6" popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`}];export{k as default};