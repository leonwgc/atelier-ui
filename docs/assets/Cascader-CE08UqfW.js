import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{H as a}from"./index-Ccf7y596.js";var o=e(),s=t(),c=[{value:`studio`,label:`Studio`,children:[{value:`aurora`,label:`Aurora`},{value:`orion`,label:`Orion`}]}];function l(){return(0,s.jsx)(a,{options:[...c,{value:`design`,label:`Design`}]})}function u(){let[e,t]=(0,o.useState)([`studio`,`orion`]);return(0,s.jsx)(a,{options:c,onChange:t,value:e})}function d(){return(0,s.jsx)(a,{options:c,defaultValue:[`studio`,`orion`]})}function f(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{options:c,onChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){return(0,s.jsx)(a,{options:c,placeholder:`Aurora Studio`})}function m(){let e=[`hover`,`click`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`expandTrigger`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{options:c,expandTrigger:e[t]})]})}function h(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`changeOnSelect`}),(0,s.jsx)(a,{options:c,changeOnSelect:e})]})}function g(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showSearch`}),(0,s.jsx)(a,{options:c,showSearch:e})]})}function _(){return(0,s.jsx)(a,{options:c,displayRender:e=>e.join(` → `)})}function v(){return(0,s.jsx)(a,{options:[],notFoundContent:`No matching studios`})}function y(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,s.jsx)(a,{options:c,disabled:e})]})}function b(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`allowClear`}),(0,s.jsx)(a,{options:c,defaultValue:[`studio`,`orion`],allowClear:e})]})}function x(){let e=[`lg`,`sm`,`md`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{options:c,size:e[t]})]})}function S(){let e=[`warning`,`error`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{options:c,status:e[t]})]})}function C(){return(0,s.jsx)(a,{options:c,label:`Workspace`})}function w(){return(0,s.jsx)(a,{options:c,hint:`Use a short name`})}function T(){return(0,s.jsx)(a,{options:c,error:`A project name is required`})}function E(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{options:c,onOpenChange:t,open:e})]})}function D(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{options:c,onOpenChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function O(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{options:c,placement:e[t]})]})}function k(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{options:c,popupClassName:`studio-popup`})]})}function A(){return(0,s.jsx)(a,{options:c,popupStyle:{border:`2px solid rebeccapurple`}})}function j(){let[e,t]=(0,o.useState)([]);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{multiple:!0,showSearch:!0,options:c,value:e,onChange:t,label:`Project locations`}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e.map(e=>e.join(` / `)).join(`, `)||`—`})]})}var M=[{prop:`options`,Demo:l,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function OptionsExample() {
  return <Cascader options={[...branches, { value: 'design', label: 'Design' }]} />;
}`},{prop:`value`,Demo:u,code:`import { useState } from 'react';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function ValueExample() {
  const [value, setValue] = useState(['studio', 'orion']);
  return <Cascader options={branches} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:d,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function DefaultValueExample() {
  return <Cascader options={branches} defaultValue={['studio', 'orion']} />;
}`},{prop:`onChange`,Demo:f,code:`import { useState } from 'react';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Cascader options={branches} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placeholder`,Demo:p,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function PlaceholderExample() {
  return <Cascader options={branches} placeholder="Aurora Studio" />;
}`},{prop:`expandTrigger`,Demo:m,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function ExpandTriggerExample() {
  const choices = ['hover', 'click'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="expandTrigger"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Cascader options={branches} expandTrigger={choices[choice]} />
    </>
  );
}`},{prop:`changeOnSelect`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function ChangeOnSelectExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        changeOnSelect
      </Checkbox>
      <Cascader options={branches} changeOnSelect={enabled} />
    </>
  );
}`},{prop:`showSearch`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function ShowSearchExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showSearch
      </Checkbox>
      <Cascader options={branches} showSearch={enabled} />
    </>
  );
}`},{prop:`displayRender`,Demo:_,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function DisplayRenderExample() {
  return <Cascader options={branches} displayRender={(labels) => labels.join(' → ')} />;
}`},{prop:`notFoundContent`,Demo:v,code:`import { Cascader } from 'atelier-ui/cascader';

export default function NotFoundContentExample() {
  return <Cascader options={[]} notFoundContent="No matching studios" />;
}`},{prop:`disabled`,Demo:y,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Cascader options={branches} disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:b,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <Cascader options={branches} defaultValue={['studio', 'orion']} allowClear={enabled} />
    </>
  );
}`},{prop:`size`,Demo:x,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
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
      <Cascader options={branches} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:S,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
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
      <Cascader options={branches} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:C,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function LabelExample() {
  return <Cascader options={branches} label="Workspace" />;
}`},{prop:`hint`,Demo:w,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function HintExample() {
  return <Cascader options={branches} hint="Use a short name" />;
}`},{prop:`error`,Demo:T,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function ErrorExample() {
  return <Cascader options={branches} error="A project name is required" />;
}`},{prop:`open`,Demo:E,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Cascader options={branches} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:D,code:`import { useState } from 'react';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Cascader options={branches} onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:O,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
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
      <Cascader options={branches} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:k,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Cascader options={branches} popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:A,code:`import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function PopupStyleExample() {
  return <Cascader options={branches} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`},{prop:`multiple`,Demo:j,code:`import { useState } from 'react';
import { Cascader } from 'atelier-ui/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export default function MultipleExample() {
  const [paths, setPaths] = useState<string[][]>([]);
  return <>
    <Cascader multiple showSearch options={branches} value={paths} onChange={setPaths} label="Project locations" />
    <output aria-live="polite">{paths.map(path => path.join(' / ')).join(', ') || '—'}</output>
  </>;
}`}];export{M as default};