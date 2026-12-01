import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{R as a}from"./index-Ccf7y596.js";var o=e(),s=t(),c=[{value:`studio`,label:`Studio`,children:[{value:`aurora`,label:`Aurora`},{value:`orion`,label:`Orion`}]}];function l(){return(0,s.jsx)(a,{treeData:[...c,{value:`design`,label:`Design`}]})}function u(){let[e,t]=(0,o.useState)(`orion`);return(0,s.jsx)(a,{treeData:c,onChange:t,value:e})}function d(){return(0,s.jsx)(a,{treeData:c,defaultValue:`orion`})}function f(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{treeData:c,onChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`multiple`}),(0,s.jsx)(a,{treeData:c,multiple:e})]})}function m(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`treeCheckable`}),(0,s.jsx)(a,{treeData:c,treeDefaultExpandAll:!0,treeCheckable:e})]})}function h(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`showSearch`}),(0,s.jsx)(a,{treeData:c,showSearch:e})]})}function g(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`treeDefaultExpandAll`}),(0,s.jsx)(a,{treeData:c,treeDefaultExpandAll:e})]})}function _(){return(0,s.jsx)(a,{treeData:c,treeDefaultExpandedKeys:[`studio`]})}function v(){return(0,s.jsx)(a,{treeData:c,placeholder:`Aurora Studio`})}function y(){return(0,s.jsx)(a,{treeData:[],notFoundContent:`No matching studios`})}function b(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,s.jsx)(a,{treeData:c,disabled:e})]})}function x(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`allowClear`}),(0,s.jsx)(a,{treeData:c,defaultValue:`orion`,allowClear:e})]})}function S(){return(0,s.jsx)(a,{treeData:c,multiple:!0,defaultValue:[`aurora`,`orion`],treeDefaultExpandAll:!0,maxTagCount:1})}function C(){let e=[`lg`,`sm`,`md`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{treeData:c,size:e[t]})]})}function w(){let e=[`warning`,`error`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{treeData:c,status:e[t]})]})}function T(){return(0,s.jsx)(a,{treeData:c,label:`Workspace`})}function E(){return(0,s.jsx)(a,{treeData:c,hint:`Use a short name`})}function D(){return(0,s.jsx)(a,{treeData:c,error:`A project name is required`})}function O(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,s.jsx)(a,{treeData:c,onOpenChange:t,open:e})]})}function k(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{treeData:c,onOpenChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function A(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`placement`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{treeData:c,placement:e[t]})]})}function j(){return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(a,{treeData:c,popupClassName:`studio-popup`})]})}function M(){return(0,s.jsx)(a,{treeData:c,popupStyle:{border:`2px solid rebeccapurple`}})}function N(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`popupMatchSelectWidth`}),(0,s.jsx)(a,{treeData:c,popupMatchSelectWidth:e})]})}function P(){let e=Array.from({length:2e3},(e,t)=>({value:String(t),label:`Project `+(t+1)}));return(0,s.jsx)(a,{treeData:e,virtual:{height:200},showSearch:!0,label:`Project directory`})}var F=[{prop:`treeData`,Demo:l,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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

export default function TreeDataExample() {
  return <TreeSelect treeData={[...branches, { value: 'design', label: 'Design' }]} />;
}`},{prop:`value`,Demo:u,code:`import { useState } from 'react';
import { TreeSelect, type TreeSelectValue } from 'atelier-ui/tree-select';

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
  const [value, setValue] = useState<TreeSelectValue>('orion');
  return <TreeSelect treeData={branches} onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:d,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
  return <TreeSelect treeData={branches} defaultValue="orion" />;
}`},{prop:`onChange`,Demo:f,code:`import { useState } from 'react';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`multiple`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TreeSelect } from 'atelier-ui/tree-select';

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
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        multiple
      </Checkbox>
      <TreeSelect treeData={branches} multiple={enabled} />
    </>
  );
}`},{prop:`treeCheckable`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TreeSelect } from 'atelier-ui/tree-select';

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

export default function TreeCheckableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        treeCheckable
      </Checkbox>
      <TreeSelect treeData={branches} treeDefaultExpandAll treeCheckable={enabled} />
    </>
  );
}`},{prop:`showSearch`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} showSearch={enabled} />
    </>
  );
}`},{prop:`treeDefaultExpandAll`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TreeSelect } from 'atelier-ui/tree-select';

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

export default function TreeDefaultExpandAllExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        treeDefaultExpandAll
      </Checkbox>
      <TreeSelect treeData={branches} treeDefaultExpandAll={enabled} />
    </>
  );
}`},{prop:`treeDefaultExpandedKeys`,Demo:_,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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

export default function TreeDefaultExpandedKeysExample() {
  return <TreeSelect treeData={branches} treeDefaultExpandedKeys={['studio']} />;
}`},{prop:`placeholder`,Demo:v,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
  return <TreeSelect treeData={branches} placeholder="Aurora Studio" />;
}`},{prop:`notFoundContent`,Demo:y,code:`import { TreeSelect } from 'atelier-ui/tree-select';

export default function NotFoundContentExample() {
  return <TreeSelect treeData={[]} notFoundContent="No matching studios" />;
}`},{prop:`disabled`,Demo:b,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:x,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} defaultValue="orion" allowClear={enabled} />
    </>
  );
}`},{prop:`maxTagCount`,Demo:S,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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

export default function MaxTagCountExample() {
  return (
    <TreeSelect
      treeData={branches}
      multiple
      defaultValue={['aurora', 'orion']}
      treeDefaultExpandAll
      maxTagCount={1}
    />
  );
}`},{prop:`size`,Demo:C,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:w,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:T,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
  return <TreeSelect treeData={branches} label="Workspace" />;
}`},{prop:`hint`,Demo:E,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
  return <TreeSelect treeData={branches} hint="Use a short name" />;
}`},{prop:`error`,Demo:D,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
  return <TreeSelect treeData={branches} error="A project name is required" />;
}`},{prop:`open`,Demo:O,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:k,code:`import { useState } from 'react';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placement`,Demo:A,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:j,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
      <TreeSelect treeData={branches} popupClassName="studio-popup" />
    </>
  );
}`},{prop:`popupStyle`,Demo:M,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
  return <TreeSelect treeData={branches} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}`},{prop:`popupMatchSelectWidth`,Demo:N,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TreeSelect } from 'atelier-ui/tree-select';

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

export default function PopupMatchSelectWidthExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        popupMatchSelectWidth
      </Checkbox>
      <TreeSelect treeData={branches} popupMatchSelectWidth={enabled} />
    </>
  );
}`},{prop:`virtual`,Demo:P,code:`import { TreeSelect } from 'atelier-ui/tree-select';

export default function VirtualExample() {
  const projects = Array.from({ length: 2000 }, (_, i) => ({ value: String(i), label: 'Project ' + (i + 1) }));
  return <TreeSelect treeData={projects} virtual={{ height: 200 }} showSearch label="Project directory" />;
}`}];export{F as default};