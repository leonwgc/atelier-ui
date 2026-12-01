import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{X as a}from"./index-Ccf7y596.js";var o=e(),s=t(),c=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function l(){return(0,s.jsx)(a,{options:[...c,{label:`Lyra`,value:`lyra`}]})}function u(){let[e,t]=(0,o.useState)(`orion`);return(0,s.jsx)(a,{options:c,onChange:t,value:e})}function d(){return(0,s.jsx)(a,{options:c,defaultValue:`orion`})}function f(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{options:c,onChange:e=>t(e??``)}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{options:c,onSelect:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function m(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{options:c,onSearch:e=>t(e??``)}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function h(){return(0,s.jsx)(a,{options:c,filterOption:(e,t)=>t.value.toLowerCase().startsWith(e.toLowerCase())})}function g(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`highlight`}),(0,s.jsx)(a,{options:c,highlight:e})]})}function _(){let e=[`lg`,`sm`,`md`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{options:c,size:e[t]})]})}function v(){let e=[`warning`,`error`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{options:c,status:e[t]})]})}function y(){return(0,s.jsx)(a,{options:c,label:`Workspace`})}function b(){return(0,s.jsx)(a,{options:c,hint:`Use a short name`})}function x(){return(0,s.jsx)(a,{options:c,error:`A project name is required`})}function S(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`allowClear`}),(0,s.jsx)(a,{options:c,defaultValue:`orion`,allowClear:e})]})}function C(){return(0,s.jsx)(a,{options:c,prefix:`@`})}function w(){return(0,s.jsx)(a,{options:c,suffix:`USD`})}function T(){return(0,s.jsx)(a,{options:[],notFoundContent:`No matching studios`})}function E(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{options:c,onOpenChange:t,open:e})]})}function D(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`defaultOpen`}),(0,s.jsx)(a,{options:c,defaultOpen:e})]})}function O(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{options:c,onOpenChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function k(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{options:c,placement:e[t]})]})}function A(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{options:c,popupClassName:`studio-popup`})]})}function j(){return(0,s.jsx)(a,{options:c,popupStyle:{border:`2px solid rebeccapurple`}})}function M(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`popupMatchSelectWidth`}),(0,s.jsx)(a,{options:c,popupMatchSelectWidth:e})]})}function N(){return(0,s.jsx)(a,{options:c,popupRender:e=>(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`strong`,{children:`Studio`}),e]})})}function P(){return(0,s.jsx)(a,{options:c,optionRender:e=>(0,s.jsxs)(`strong`,{children:[`✦ `,e.label]})})}function F(){return(0,s.jsx)(a,{options:c,placeholder:`Aurora Studio`})}function I(){return(0,s.jsx)(a,{options:c,disabled:!0})}var L=[{prop:`options`,Demo:l,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <AutoComplete options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`value`,Demo:u,code:`import { useState } from 'react';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('orion');
  return <AutoComplete options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:d,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <AutoComplete options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:f,code:`import { useState } from 'react';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onSelect`,Demo:p,code:`import { useState } from 'react';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onSearch`,Demo:m,code:`import { useState } from 'react';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnSearchExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onSearch={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`filterOption`,Demo:h,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function FilterOptionExample() {
  return (
    <AutoComplete
      options={options}
      filterOption={(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}`},{prop:`highlight`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function HighlightExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        highlight
      </Checkbox>
      <AutoComplete options={options} highlight={enabled} />
    </>
  );
}`},{prop:`size`,Demo:_,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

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
      <AutoComplete options={options} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:v,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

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
      <AutoComplete options={options} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:y,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <AutoComplete options={options} label="Workspace" />;
}`},{prop:`hint`,Demo:b,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function HintExample() {
  return <AutoComplete options={options} hint="Use a short name" />;
}`},{prop:`error`,Demo:x,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ErrorExample() {
  return <AutoComplete options={options} error="A project name is required" />;
}`},{prop:`allowClear`,Demo:S,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <AutoComplete options={options} defaultValue="orion" allowClear={enabled} />
    </>
  );
}`},{prop:`prefix`,Demo:C,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PrefixExample() {
  return <AutoComplete options={options} prefix="@" />;
}`},{prop:`suffix`,Demo:w,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function SuffixExample() {
  return <AutoComplete options={options} suffix="USD" />;
}`},{prop:`notFoundContent`,Demo:T,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

export default function NotFoundContentExample() {
  return <AutoComplete options={[]} notFoundContent="No matching studios" />;
}`},{prop:`open`,Demo:E,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <AutoComplete options={options} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`defaultOpen`,Demo:D,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        defaultOpen
      </Checkbox>
      <AutoComplete options={options} defaultOpen={enabled} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:O,code:`import { useState } from 'react';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:k,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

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
      <AutoComplete options={options} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:A,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <AutoComplete options={options} popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:j,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupStyleExample() {
  return <AutoComplete options={options} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`},{prop:`popupMatchSelectWidth`,Demo:M,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupMatchSelectWidthExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        popupMatchSelectWidth
      </Checkbox>
      <AutoComplete options={options} popupMatchSelectWidth={enabled} />
    </>
  );
}`},{prop:`popupRender`,Demo:N,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupRenderExample() {
  return (
    <AutoComplete
      options={options}
      popupRender={(menu) => (
        <div>
          <strong>Studio</strong>
          {menu}
        </div>
      )}
    />
  );
}`},{prop:`optionRender`,Demo:P,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionRenderExample() {
  return <AutoComplete options={options} optionRender={(option) => <strong>✦ {option.label}</strong>} />;
}`},{prop:`placeholder`,Demo:F,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PlaceholderExample() {
  return <AutoComplete options={options} placeholder="Aurora Studio" />;
}`},{prop:`disabled`,Demo:I,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DisabledExample() {
  return <AutoComplete options={options} disabled />;
}`}];export{L as default};