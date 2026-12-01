import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{B as r}from"./index-Ccf7y596.js";var i=e(),a=t(),o=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function s(){return(0,a.jsx)(r,{options:[...o,{label:`Lyra`,value:`lyra`}],placeholder:`@aurora`})}function c(){let[e,t]=(0,i.useState)(`@aurora `);return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,onChange:t,value:e})}function l(){return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,defaultValue:`@aurora `})}function u(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{options:o,placeholder:`@aurora`,onChange:e=>t(e??``)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,onSelect:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,onSearch:e=>t(e??``)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,prefix:[`@`,`#`]})}function m(){return(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,split:`, `})}function h(){return(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,filterOption:(e,t)=>t.value.toLowerCase().startsWith(e.toLowerCase())})}function g(){return(0,a.jsx)(r,{options:[],placeholder:`Type @ to mention someone`,notFoundContent:`No matching studios`})}function _(){let e=[`lg`,`sm`,`md`],[t,s]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>s(Number(e))}),(0,a.jsx)(r,{options:o,placeholder:`@aurora`,size:e[t]})]})}function v(){let e=[`warning`,`error`],[t,s]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>s(Number(e))}),(0,a.jsx)(r,{options:o,placeholder:`@aurora`,status:e[t]})]})}function y(){return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,label:`Workspace`})}function b(){return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,hint:`Use a short name`})}function x(){return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,error:`A project name is required`})}function S(){return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,autoSize:{minRows:2,maxRows:5}})}function C(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,s]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>s(Number(e))}),(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,placement:e[t]})]})}function w(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,popupClassName:`studio-popup`})]})}function T(){return(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,popupStyle:{border:`2px solid rebeccapurple`}})}function E(){return(0,a.jsx)(r,{options:o,placeholder:`Type @ to mention someone`,optionRender:e=>(0,a.jsxs)(`strong`,{children:[`✦ `,e.label]})})}function D(){return(0,a.jsx)(r,{options:o,placeholder:`Aurora Studio`})}function O(){return(0,a.jsx)(r,{options:o,placeholder:`@aurora`,disabled:!0})}var k=[{prop:`options`,Demo:s,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <Mentions options={[...options, { label: 'Lyra', value: 'lyra' }]} placeholder="@aurora" />;
}`},{prop:`value`,Demo:c,code:`import { useState } from 'react';
import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('@aurora ');
  return <Mentions options={options} placeholder="@aurora" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:l,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <Mentions options={options} placeholder="@aurora" defaultValue="@aurora " />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Mentions options={options} placeholder="@aurora" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onSelect`,Demo:d,code:`import { useState } from 'react';
import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Mentions
        options={options}
        placeholder="Type @ to mention someone"
        onSelect={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onSearch`,Demo:f,code:`import { useState } from 'react';
import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnSearchExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Mentions
        options={options}
        placeholder="Type @ to mention someone"
        onSearch={(value) => setResult(value ?? '')}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`prefix`,Demo:p,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PrefixExample() {
  return <Mentions options={options} placeholder="@aurora" prefix={['@', '#']} />;
}`},{prop:`split`,Demo:m,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function SplitExample() {
  return <Mentions options={options} placeholder="Type @ to mention someone" split=", " />;
}`},{prop:`filterOption`,Demo:h,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function FilterOptionExample() {
  return (
    <Mentions
      options={options}
      placeholder="Type @ to mention someone"
      filterOption={(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}`},{prop:`notFoundContent`,Demo:g,code:`import { Mentions } from 'atelier-ui/mentions';

export default function NotFoundContentExample() {
  return (
    <Mentions options={[]} placeholder="Type @ to mention someone" notFoundContent="No matching studios" />
  );
}`},{prop:`size`,Demo:_,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Mentions } from 'atelier-ui/mentions';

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
      <Mentions options={options} placeholder="@aurora" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:v,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Mentions } from 'atelier-ui/mentions';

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
      <Mentions options={options} placeholder="@aurora" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:y,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <Mentions options={options} placeholder="@aurora" label="Workspace" />;
}`},{prop:`hint`,Demo:b,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function HintExample() {
  return <Mentions options={options} placeholder="@aurora" hint="Use a short name" />;
}`},{prop:`error`,Demo:x,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ErrorExample() {
  return <Mentions options={options} placeholder="@aurora" error="A project name is required" />;
}`},{prop:`autoSize`,Demo:S,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function AutoSizeExample() {
  return <Mentions options={options} placeholder="@aurora" autoSize={{ minRows: 2, maxRows: 5 }} />;
}`},{prop:`placement`,Demo:C,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Mentions } from 'atelier-ui/mentions';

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
      <Mentions options={options} placeholder="Type @ to mention someone" placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:w,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Mentions options={options} placeholder="Type @ to mention someone" popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:T,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupStyleExample() {
  return (
    <Mentions
      options={options}
      placeholder="Type @ to mention someone"
      popupStyle={{ border: '2px solid rebeccapurple' }}
    />
  );
}`},{prop:`optionRender`,Demo:E,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionRenderExample() {
  return (
    <Mentions
      options={options}
      placeholder="Type @ to mention someone"
      optionRender={(option) => <strong>✦ {option.label}</strong>}
    />
  );
}`},{prop:`placeholder`,Demo:D,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PlaceholderExample() {
  return <Mentions options={options} placeholder="Aurora Studio" />;
}`},{prop:`disabled`,Demo:O,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DisabledExample() {
  return <Mentions options={options} placeholder="@aurora" disabled />;
}`}];export{k as default};