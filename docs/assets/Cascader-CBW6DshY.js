import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{G as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=[{value:`studio`,label:`Studio`,children:[{value:`aurora`,label:`Aurora`},{value:`orion`,label:`Orion`}]}];function o(){return(0,i.jsx)(n,{options:[...a,{value:`design`,label:`Design`}]})}function s(){let[e,t]=(0,r.useState)([`studio`,`orion`]);return(0,i.jsx)(n,{options:a,onChange:t,value:e})}function c(){return(0,i.jsx)(n,{options:a,defaultValue:[`studio`,`orion`]})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){return(0,i.jsx)(n,{options:a,placeholder:`Aurora Studio`})}function d(){let e=[`hover`,`click`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`expandTrigger`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,expandTrigger:e[t]})]})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`changeOnSelect`]}),(0,i.jsx)(n,{options:a,changeOnSelect:e})]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showSearch`]}),(0,i.jsx)(n,{options:a,showSearch:e})]})}function m(){return(0,i.jsx)(n,{options:a,displayRender:e=>e.join(` → `)})}function h(){return(0,i.jsx)(n,{options:[],notFoundContent:`No matching studios`})}function g(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{options:a,disabled:e})]})}function _(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowClear`]}),(0,i.jsx)(n,{options:a,defaultValue:[`studio`,`orion`],allowClear:e})]})}function v(){let e=[`lg`,`sm`,`md`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,size:e[t]})]})}function y(){let e=[`warning`,`error`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,status:e[t]})]})}function b(){return(0,i.jsx)(n,{options:a,label:`Workspace`})}function x(){return(0,i.jsx)(n,{options:a,hint:`Use a short name`})}function S(){return(0,i.jsx)(n,{options:a,error:`A project name is required`})}function C(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{options:a,onOpenChange:t,open:e})]})}function w(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{options:a,onOpenChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function T(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{options:a,placement:e[t]})]})}function E(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{options:a,popupClassName:`studio-popup`})]})}function D(){return(0,i.jsx)(n,{options:a,popupStyle:{border:`2px solid rebeccapurple`}})}var O=[{prop:`options`,Demo:o,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`value`,Demo:s,code:`import { useState } from 'react';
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
}`},{prop:`defaultValue`,Demo:c,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`placeholder`,Demo:u,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`expandTrigger`,Demo:d,code:`import { useState } from 'react';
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
      <label>
        expandTrigger{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Cascader options={branches} expandTrigger={choices[choice]} />
    </>
  );
}`},{prop:`changeOnSelect`,Demo:f,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        changeOnSelect
      </label>
      <Cascader options={branches} changeOnSelect={enabled} />
    </>
  );
}`},{prop:`showSearch`,Demo:p,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSearch
      </label>
      <Cascader options={branches} showSearch={enabled} />
    </>
  );
}`},{prop:`displayRender`,Demo:m,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`notFoundContent`,Demo:h,code:`import { Cascader } from 'atelier-ui/cascader';

export default function NotFoundContentExample() {
  return <Cascader options={[]} notFoundContent="No matching studios" />;
}`},{prop:`disabled`,Demo:g,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Cascader options={branches} disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:_,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
      <Cascader options={branches} defaultValue={['studio', 'orion']} allowClear={enabled} />
    </>
  );
}`},{prop:`size`,Demo:v,code:`import { useState } from 'react';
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
      <Cascader options={branches} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:y,code:`import { useState } from 'react';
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
      <Cascader options={branches} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:b,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`hint`,Demo:x,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`error`,Demo:S,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`open`,Demo:C,code:`import { useState } from 'react';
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
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <Cascader options={branches} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:w,code:`import { useState } from 'react';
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
}`},{prop:`placement`,Demo:T,code:`import { useState } from 'react';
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
      <Cascader options={branches} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:E,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`},{prop:`popupStyle`,Demo:D,code:`import { Cascader } from 'atelier-ui/cascader';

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
}`}];export{O as default};