import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";var a=e(),o=t(),s=[{label:`Aurora`,value:`aurora`},{label:`Orion`,value:`orion`},{label:`Vega`,value:`vega`,disabled:!0}];function c(){return(0,o.jsx)(r,{options:[...s,{label:`Lyra`,value:`lyra`}]})}function l(){let e=[`lg`,`sm`,`md`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{options:s,size:e[t]})]})}function u(){let e=[`warning`,`error`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{options:s,status:e[t]})]})}function d(){return(0,o.jsx)(r,{options:s,label:`Workspace`})}function f(){return(0,o.jsx)(r,{options:s,hint:`Use a short name`})}function p(){return(0,o.jsx)(r,{options:s,error:`A project name is required`})}function m(){return(0,o.jsx)(r,{options:s,placeholder:`Aurora Studio`})}function h(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`searchable`}),(0,o.jsx)(r,{options:s,searchable:e})]})}function g(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`multiple`}),(0,o.jsx)(r,{options:s,multiple:e})]})}function _(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,o.jsx)(r,{options:s,disabled:e})]})}function v(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`allowClear`}),(0,o.jsx)(r,{options:s,defaultValue:`orion`,allowClear:e})]})}function y(){return(0,o.jsx)(r,{options:s,multiple:!0,defaultValue:[`aurora`,`orion`],maxTagCount:1})}function b(){return(0,o.jsx)(r,{options:s,name:`studio`})}function x(){return(0,o.jsx)(r,{options:s,prefix:`@`})}function S(){let[e,t]=(0,a.useState)(`orion`);return(0,o.jsx)(r,{options:s,onChange:t,value:e})}function C(){return(0,o.jsx)(r,{options:s,defaultValue:`orion`})}function w(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{options:s,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function T(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{options:s,searchable:!0,onSearch:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function E(){return(0,o.jsx)(r,{options:s,searchable:!0,filterOption:(e,t)=>t.value.toLowerCase().startsWith(e.toLowerCase())})}function D(){return(0,o.jsx)(r,{options:[],notFoundContent:`No matching studios`})}function O(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,o.jsx)(r,{options:s,onOpenChange:t,open:e})]})}function k(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`defaultOpen`}),(0,o.jsx)(r,{options:s,defaultOpen:e})]})}function A(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{options:s,onOpenChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function j(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{options:s,placement:e[t]})]})}function M(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsx)(r,{options:s,popupClassName:`studio-popup`})]})}function N(){return(0,o.jsx)(r,{options:s,popupStyle:{border:`2px solid rebeccapurple`}})}function P(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`popupMatchSelectWidth`}),(0,o.jsx)(r,{options:s,popupMatchSelectWidth:e})]})}function F(){return(0,o.jsx)(r,{options:s,popupRender:e=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`strong`,{children:`Studio`}),e]})})}function I(){return(0,o.jsx)(r,{options:s,optionRender:e=>(0,o.jsxs)(`strong`,{children:[`✦ `,e.label]})})}function L(){return(0,o.jsx)(r,{options:s,defaultValue:`orion`,labelRender:e=>(0,o.jsxs)(`strong`,{children:[`✓ `,e.label]})})}function R(){return(0,o.jsx)(r,{multiple:!0,allowCreate:!0,label:`Project tags`,placeholder:`Choose or type a tag`,options:[{value:`design`,label:`Design`}]})}function z(){return(0,o.jsx)(r,{multiple:!0,maxCount:2,label:`Choose two reviewers`,options:[`Ada`,`Luna`,`Alex`].map(e=>({label:e,value:e}))})}var B=[{prop:`options`,Demo:c,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionsExample() {
  return <Select options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}`},{prop:`size`,Demo:l,code:`import { useState } from 'react';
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
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Select options={options} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:u,code:`import { useState } from 'react';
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
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Select options={options} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:d,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function LabelExample() {
  return <Select options={options} label="Workspace" />;
}`},{prop:`hint`,Demo:f,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function HintExample() {
  return <Select options={options} hint="Use a short name" />;
}`},{prop:`error`,Demo:p,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ErrorExample() {
  return <Select options={options} error="A project name is required" />;
}`},{prop:`placeholder`,Demo:m,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PlaceholderExample() {
  return <Select options={options} placeholder="Aurora Studio" />;
}`},{prop:`searchable`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        searchable
      </Checkbox>
      <Select options={options} searchable={enabled} />
    </>
  );
}`},{prop:`multiple`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        multiple
      </Checkbox>
      <Select options={options} multiple={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:_,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Select options={options} disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:v,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <Select options={options} defaultValue="orion" allowClear={enabled} />
    </>
  );
}`},{prop:`maxTagCount`,Demo:y,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function MaxTagCountExample() {
  return <Select options={options} multiple defaultValue={['aurora', 'orion']} maxTagCount={1} />;
}`},{prop:`name`,Demo:b,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function NameExample() {
  return <Select options={options} name="studio" />;
}`},{prop:`prefix`,Demo:x,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PrefixExample() {
  return <Select options={options} prefix="@" />;
}`},{prop:`value`,Demo:S,code:`import { useState } from 'react';
import { Select, type SelectValue } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function ValueExample() {
  const [value, setValue] = useState<SelectValue>('orion');
  return <Select options={options} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:C,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function DefaultValueExample() {
  return <Select options={options} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:w,code:`import { useState } from 'react';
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
}`},{prop:`onSearch`,Demo:T,code:`import { useState } from 'react';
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
}`},{prop:`filterOption`,Demo:E,code:`import { Select } from 'atelier-ui/select';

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
}`},{prop:`notFoundContent`,Demo:D,code:`import { Select } from 'atelier-ui/select';

export default function NotFoundContentExample() {
  return <Select options={[]} notFoundContent="No matching studios" />;
}`},{prop:`open`,Demo:O,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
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
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Select options={options} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`defaultOpen`,Demo:k,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        defaultOpen
      </Checkbox>
      <Select options={options} defaultOpen={enabled} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:A,code:`import { useState } from 'react';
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
}`},{prop:`placement`,Demo:j,code:`import { useState } from 'react';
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Select options={options} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:M,code:`import { Select } from 'atelier-ui/select';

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
}`},{prop:`popupStyle`,Demo:N,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function PopupStyleExample() {
  return <Select options={options} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`},{prop:`popupMatchSelectWidth`,Demo:P,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        popupMatchSelectWidth
      </Checkbox>
      <Select options={options} popupMatchSelectWidth={enabled} />
    </>
  );
}`},{prop:`popupRender`,Demo:F,code:`import { Select } from 'atelier-ui/select';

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
}`},{prop:`optionRender`,Demo:I,code:`import { Select } from 'atelier-ui/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export default function OptionRenderExample() {
  return <Select options={options} optionRender={(option) => <strong>✦ {option.label}</strong>} />;
}`},{prop:`labelRender`,Demo:L,code:`import { Select } from 'atelier-ui/select';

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
}`},{prop:`allowCreate`,Demo:R,code:`import { Select } from 'atelier-ui/select';

export default function AllowCreateExample() {
  return <Select multiple allowCreate label="Project tags" placeholder="Choose or type a tag"
    options={[{ value: 'design', label: 'Design' }]} />;
}`},{prop:`maxCount`,Demo:z,code:`import { Select } from 'atelier-ui/select';

export default function MaxCountExample() {
  return <Select multiple maxCount={2} label="Choose two reviewers"
    options={['Ada', 'Luna', 'Alex'].map(name => ({ label: name, value: name }))} />;
}`}];export{B as default};