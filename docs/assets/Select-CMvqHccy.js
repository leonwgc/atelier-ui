import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{in as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function o(){return(0,i.jsx)(n,{options:[...a,{label:`Lyra`,value:`lyra`}]})}function s(){let e=[`lg`,`sm`,`md`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,size:e[t]})]})}function c(){let e=[`warning`,`error`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,status:e[t]})]})}function l(){return(0,i.jsx)(n,{options:a,label:`Workspace`})}function u(){return(0,i.jsx)(n,{options:a,hint:`Use a short name`})}function d(){return(0,i.jsx)(n,{options:a,error:`A project name is required`})}function f(){return(0,i.jsx)(n,{options:a,placeholder:`Aurora Studio`})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`searchable`]}),(0,i.jsx)(n,{options:a,searchable:e})]})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`multiple`]}),(0,i.jsx)(n,{options:a,multiple:e})]})}function h(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{options:a,disabled:e})]})}function g(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowClear`]}),(0,i.jsx)(n,{options:a,defaultValue:`orion`,allowClear:e})]})}function _(){return(0,i.jsx)(n,{options:a,multiple:!0,defaultValue:[`aurora`,`orion`],maxTagCount:1})}function v(){return(0,i.jsx)(n,{options:a,name:`studio`})}function y(){return(0,i.jsx)(n,{options:a,prefix:`@`})}function b(){let[e,t]=(0,r.useState)(`orion`);return(0,i.jsx)(n,{options:a,onChange:t,value:e})}function x(){return(0,i.jsx)(n,{options:a,defaultValue:`orion`})}function S(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function C(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,searchable:!0,onSearch:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function w(){return(0,i.jsx)(n,{options:a,searchable:!0,filterOption:(e,t)=>t.value.toLowerCase().startsWith(e.toLowerCase())})}function T(){return(0,i.jsx)(n,{options:[],notFoundContent:`No matching studios`})}function E(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{options:a,onOpenChange:t,open:e})]})}function D(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`defaultOpen`]}),(0,i.jsx)(n,{options:a,defaultOpen:e})]})}function O(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onOpenChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function k(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,placement:e[t]})]})}function A(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{options:a,popupClassName:`studio-popup`})]})}function j(){return(0,i.jsx)(n,{options:a,popupStyle:{border:`2px solid rebeccapurple`}})}function M(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`popupMatchSelectWidth`]}),(0,i.jsx)(n,{options:a,popupMatchSelectWidth:e})]})}function N(){return(0,i.jsx)(n,{options:a,popupRender:e=>(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`strong`,{children:`Studio`}),e]})})}function P(){return(0,i.jsx)(n,{options:a,optionRender:e=>(0,i.jsxs)(`strong`,{children:[`✦ `,e.label]})})}function F(){return(0,i.jsx)(n,{options:a,defaultValue:`orion`,labelRender:e=>(0,i.jsxs)(`strong`,{children:[`✓ `,e.label]})})}var I=[{prop:`options`,Demo:o,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <Select options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`size`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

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
      <Select options={options} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:c,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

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
      <Select options={options} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:l,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <Select options={options} label="Workspace" />;
}`},{prop:`hint`,Demo:u,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function HintExample() {
  return <Select options={options} hint="Use a short name" />;
}`},{prop:`error`,Demo:d,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ErrorExample() {
  return <Select options={options} error="A project name is required" />;
}`},{prop:`placeholder`,Demo:f,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PlaceholderExample() {
  return <Select options={options} placeholder="Aurora Studio" />;
}`},{prop:`searchable`,Demo:p,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function SearchableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        searchable
      </label>
      <Select options={options} searchable={enabled} />
    </>
  );
}`},{prop:`multiple`,Demo:m,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function MultipleExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        multiple
      </label>
      <Select options={options} multiple={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:h,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Select options={options} disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:g,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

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
      <Select options={options} defaultValue="orion" allowClear={enabled} />
    </>
  );
}`},{prop:`maxTagCount`,Demo:_,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function MaxTagCountExample() {
  return <Select options={options} multiple defaultValue={['aurora', 'orion']} maxTagCount={1} />;
}`},{prop:`name`,Demo:v,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function NameExample() {
  return <Select options={options} name="studio" />;
}`},{prop:`prefix`,Demo:y,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PrefixExample() {
  return <Select options={options} prefix="@" />;
}`},{prop:`value`,Demo:b,code:`import { useState } from 'react';
import { Select, type SelectValue } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState<SelectValue>('orion');
  return <Select options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:x,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <Select options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:S,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Select options={options} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onSearch`,Demo:C,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnSearchExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Select options={options} searchable onSearch={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`filterOption`,Demo:w,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function FilterOptionExample() {
  return (
    <Select
      options={options}
      searchable
      filterOption={(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}`},{prop:`notFoundContent`,Demo:T,code:`import { Select } from 'atelier-ui/select';

export default function NotFoundContentExample() {
  return <Select options={[]} notFoundContent="No matching studios" />;
}`},{prop:`open`,Demo:E,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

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
      <Select options={options} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`defaultOpen`,Demo:D,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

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
      <Select options={options} defaultOpen={enabled} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:O,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Select options={options} onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:k,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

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
      <Select options={options} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:A,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Select options={options} popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:j,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupStyleExample() {
  return <Select options={options} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`},{prop:`popupMatchSelectWidth`,Demo:M,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';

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
      <Select options={options} popupMatchSelectWidth={enabled} />
    </>
  );
}`},{prop:`popupRender`,Demo:N,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupRenderExample() {
  return (
    <Select
      options={options}
      popupRender={(menu) => (
        <div>
          <strong>Studio</strong>
          {menu}
        </div>
      )}
    />
  );
}`},{prop:`optionRender`,Demo:P,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionRenderExample() {
  return <Select options={options} optionRender={(option) => <strong>✦ {option.label}</strong>} />;
}`},{prop:`labelRender`,Demo:F,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelRenderExample() {
  return (
    <Select
      options={options}
      defaultValue="orion"
      labelRender={(option) => <strong>✓ {option.label}</strong>}
    />
  );
}`}];export{I as default};