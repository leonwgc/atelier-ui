import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{U as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function o(){return(0,i.jsx)(n,{options:[...a,{label:`Lyra`,value:`lyra`}],placeholder:`@aurora`})}function s(){let[e,t]=(0,r.useState)(`@aurora `);return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,onChange:t,value:e})}function c(){return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,defaultValue:`@aurora `})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,placeholder:`@aurora`,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,onSelect:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,onSearch:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,prefix:[`@`,`#`]})}function p(){return(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,split:`, `})}function m(){return(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,filterOption:(e,t)=>t.value.toLowerCase().startsWith(e.toLowerCase())})}function h(){return(0,i.jsx)(n,{options:[],placeholder:`Type @ to mention someone`,notFoundContent:`No matching studios`})}function g(){let e=[`lg`,`sm`,`md`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,placeholder:`@aurora`,size:e[t]})]})}function _(){let e=[`warning`,`error`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,placeholder:`@aurora`,status:e[t]})]})}function v(){return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,label:`Workspace`})}function y(){return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,hint:`Use a short name`})}function b(){return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,error:`A project name is required`})}function x(){return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,autoSize:{minRows:2,maxRows:5}})}function S(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,placement:e[t]})]})}function C(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,popupClassName:`studio-popup`})]})}function w(){return(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,popupStyle:{border:`2px solid rebeccapurple`}})}function T(){return(0,i.jsx)(n,{options:a,placeholder:`Type @ to mention someone`,optionRender:e=>(0,i.jsxs)(`strong`,{children:[`✦ `,e.label]})})}function E(){return(0,i.jsx)(n,{options:a,placeholder:`Aurora Studio`})}function D(){return(0,i.jsx)(n,{options:a,placeholder:`@aurora`,disabled:!0})}var O=[{prop:`options`,Demo:o,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <Mentions options={[...options, { label: 'Lyra', value: 'lyra' }]} placeholder="@aurora" />;
}`},{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('@aurora ');
  return <Mentions options={options} placeholder="@aurora" onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <Mentions options={options} placeholder="@aurora" defaultValue="@aurora " />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`onSelect`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`onSearch`,Demo:d,code:`import { useState } from 'react';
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
}`},{prop:`prefix`,Demo:f,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PrefixExample() {
  return <Mentions options={options} placeholder="@aurora" prefix={['@', '#']} />;
}`},{prop:`split`,Demo:p,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function SplitExample() {
  return <Mentions options={options} placeholder="Type @ to mention someone" split=", " />;
}`},{prop:`filterOption`,Demo:m,code:`import { Mentions } from 'atelier-ui/mentions';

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
}`},{prop:`notFoundContent`,Demo:h,code:`import { Mentions } from 'atelier-ui/mentions';

export default function NotFoundContentExample() {
  return (
    <Mentions options={[]} placeholder="Type @ to mention someone" notFoundContent="No matching studios" />
  );
}`},{prop:`size`,Demo:g,code:`import { useState } from 'react';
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
      <Mentions options={options} placeholder="@aurora" size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:_,code:`import { useState } from 'react';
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
      <Mentions options={options} placeholder="@aurora" status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:v,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <Mentions options={options} placeholder="@aurora" label="Workspace" />;
}`},{prop:`hint`,Demo:y,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function HintExample() {
  return <Mentions options={options} placeholder="@aurora" hint="Use a short name" />;
}`},{prop:`error`,Demo:b,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ErrorExample() {
  return <Mentions options={options} placeholder="@aurora" error="A project name is required" />;
}`},{prop:`autoSize`,Demo:x,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function AutoSizeExample() {
  return <Mentions options={options} placeholder="@aurora" autoSize={{ minRows: 2, maxRows: 5 }} />;
}`},{prop:`placement`,Demo:S,code:`import { useState } from 'react';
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
      <Mentions options={options} placeholder="Type @ to mention someone" placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:C,code:`import { Mentions } from 'atelier-ui/mentions';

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
}`},{prop:`popupStyle`,Demo:w,code:`import { Mentions } from 'atelier-ui/mentions';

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
}`},{prop:`optionRender`,Demo:T,code:`import { Mentions } from 'atelier-ui/mentions';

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
}`},{prop:`placeholder`,Demo:E,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PlaceholderExample() {
  return <Mentions options={options} placeholder="Aurora Studio" />;
}`},{prop:`disabled`,Demo:D,code:`import { Mentions } from 'atelier-ui/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DisabledExample() {
  return <Mentions options={options} placeholder="@aurora" disabled />;
}`}];export{O as default};