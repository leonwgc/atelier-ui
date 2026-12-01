import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{it as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function o(){return(0,i.jsx)(n,{options:[...a,{label:`Lyra`,value:`lyra`}]})}function s(){let[e,t]=(0,r.useState)(`orion`);return(0,i.jsx)(n,{options:a,onChange:t,value:e})}function c(){return(0,i.jsx)(n,{options:a,defaultValue:`orion`})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onChange:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onSelect:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onSearch:e=>t(e??``)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){return(0,i.jsx)(n,{options:a,filterOption:(e,t)=>t.value.toLowerCase().startsWith(e.toLowerCase())})}function p(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`highlight`]}),(0,i.jsx)(n,{options:a,highlight:e})]})}function m(){let e=[`lg`,`sm`,`md`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,size:e[t]})]})}function h(){let e=[`warning`,`error`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,status:e[t]})]})}function g(){return(0,i.jsx)(n,{options:a,label:`Workspace`})}function _(){return(0,i.jsx)(n,{options:a,hint:`Use a short name`})}function v(){return(0,i.jsx)(n,{options:a,error:`A project name is required`})}function y(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowClear`]}),(0,i.jsx)(n,{options:a,defaultValue:`orion`,allowClear:e})]})}function b(){return(0,i.jsx)(n,{options:a,prefix:`@`})}function x(){return(0,i.jsx)(n,{options:a,suffix:`USD`})}function S(){return(0,i.jsx)(n,{options:[],notFoundContent:`No matching studios`})}function C(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{options:a,onOpenChange:t,open:e})]})}function w(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`defaultOpen`]}),(0,i.jsx)(n,{options:a,defaultOpen:e})]})}function T(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onOpenChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function E(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,placement:e[t]})]})}function D(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{options:a,popupClassName:`studio-popup`})]})}function O(){return(0,i.jsx)(n,{options:a,popupStyle:{border:`2px solid rebeccapurple`}})}function k(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`popupMatchSelectWidth`]}),(0,i.jsx)(n,{options:a,popupMatchSelectWidth:e})]})}function A(){return(0,i.jsx)(n,{options:a,popupRender:e=>(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`strong`,{children:`Studio`}),e]})})}function j(){return(0,i.jsx)(n,{options:a,optionRender:e=>(0,i.jsxs)(`strong`,{children:[`✦ `,e.label]})})}function M(){return(0,i.jsx)(n,{options:a,placeholder:`Aurora Studio`})}function N(){return(0,i.jsx)(n,{options:a,disabled:!0})}var P=[{prop:`options`,Demo:o,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <AutoComplete options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState('orion');
  return <AutoComplete options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <AutoComplete options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`onSelect`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`onSearch`,Demo:d,code:`import { useState } from 'react';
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
}`},{prop:`filterOption`,Demo:f,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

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
}`},{prop:`highlight`,Demo:p,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        highlight
      </label>
      <AutoComplete options={options} highlight={enabled} />
    </>
  );
}`},{prop:`size`,Demo:m,code:`import { useState } from 'react';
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
      <AutoComplete options={options} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:h,code:`import { useState } from 'react';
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
      <AutoComplete options={options} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:g,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <AutoComplete options={options} label="Workspace" />;
}`},{prop:`hint`,Demo:_,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function HintExample() {
  return <AutoComplete options={options} hint="Use a short name" />;
}`},{prop:`error`,Demo:v,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ErrorExample() {
  return <AutoComplete options={options} error="A project name is required" />;
}`},{prop:`allowClear`,Demo:y,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
      <AutoComplete options={options} defaultValue="orion" allowClear={enabled} />
    </>
  );
}`},{prop:`prefix`,Demo:b,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PrefixExample() {
  return <AutoComplete options={options} prefix="@" />;
}`},{prop:`suffix`,Demo:x,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function SuffixExample() {
  return <AutoComplete options={options} suffix="USD" />;
}`},{prop:`notFoundContent`,Demo:S,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

export default function NotFoundContentExample() {
  return <AutoComplete options={[]} notFoundContent="No matching studios" />;
}`},{prop:`open`,Demo:C,code:`import { useState } from 'react';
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
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <AutoComplete options={options} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`defaultOpen`,Demo:w,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        defaultOpen
      </label>
      <AutoComplete options={options} defaultOpen={enabled} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:T,code:`import { useState } from 'react';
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
}`},{prop:`placement`,Demo:E,code:`import { useState } from 'react';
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
      <AutoComplete options={options} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:D,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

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
}`},{prop:`popupStyle`,Demo:O,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupStyleExample() {
  return <AutoComplete options={options} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`},{prop:`popupMatchSelectWidth`,Demo:k,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        popupMatchSelectWidth
      </label>
      <AutoComplete options={options} popupMatchSelectWidth={enabled} />
    </>
  );
}`},{prop:`popupRender`,Demo:A,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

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
}`},{prop:`optionRender`,Demo:j,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionRenderExample() {
  return <AutoComplete options={options} optionRender={(option) => <strong>✦ {option.label}</strong>} />;
}`},{prop:`placeholder`,Demo:M,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PlaceholderExample() {
  return <AutoComplete options={options} placeholder="Aurora Studio" />;
}`},{prop:`disabled`,Demo:N,code:`import { AutoComplete } from 'atelier-ui/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DisabledExample() {
  return <AutoComplete options={options} disabled />;
}`}];export{P as default};