import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{V as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{value:`studio`,label:`Studio`,children:[{value:`aurora`,label:`Aurora`},{value:`orion`,label:`Orion`}]}];function o(){return(0,i.jsx)(n,{treeData:[...a,{value:`design`,label:`Design`}]})}function s(){let[e,t]=(0,r.useState)(`orion`);return(0,i.jsx)(n,{treeData:a,onChange:t,value:e})}function c(){return(0,i.jsx)(n,{treeData:a,defaultValue:`orion`})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{treeData:a,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`multiple`]}),(0,i.jsx)(n,{treeData:a,multiple:e})]})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`treeCheckable`]}),(0,i.jsx)(n,{treeData:a,treeDefaultExpandAll:!0,treeCheckable:e})]})}function f(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showSearch`]}),(0,i.jsx)(n,{treeData:a,showSearch:e})]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`treeDefaultExpandAll`]}),(0,i.jsx)(n,{treeData:a,treeDefaultExpandAll:e})]})}function m(){return(0,i.jsx)(n,{treeData:a,treeDefaultExpandedKeys:[`studio`]})}function h(){return(0,i.jsx)(n,{treeData:a,placeholder:`Aurora Studio`})}function g(){return(0,i.jsx)(n,{treeData:[],notFoundContent:`No matching studios`})}function _(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{treeData:a,disabled:e})]})}function v(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`allowClear`]}),(0,i.jsx)(n,{treeData:a,defaultValue:`orion`,allowClear:e})]})}function y(){return(0,i.jsx)(n,{treeData:a,multiple:!0,defaultValue:[`aurora`,`orion`],treeDefaultExpandAll:!0,maxTagCount:1})}function b(){let e=[`lg`,`sm`,`md`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{treeData:a,size:e[t]})]})}function x(){let e=[`warning`,`error`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{treeData:a,status:e[t]})]})}function S(){return(0,i.jsx)(n,{treeData:a,label:`Workspace`})}function C(){return(0,i.jsx)(n,{treeData:a,hint:`Use a short name`})}function w(){return(0,i.jsx)(n,{treeData:a,error:`A project name is required`})}function T(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,i.jsx)(n,{treeData:a,onOpenChange:t,open:e})]})}function E(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{treeData:a,onOpenChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function D(){let e=[`top-start`,`top`,`bottom`,`left`,`right`,`bottom-start`,`bottom-end`,`top-end`,`right-start`,`right-end`,`left-start`,`left-end`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`placement`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{treeData:a,placement:e[t]})]})}function O(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{treeData:a,popupClassName:`studio-popup`})]})}function k(){return(0,i.jsx)(n,{treeData:a,popupStyle:{border:`2px solid rebeccapurple`}})}function A(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`popupMatchSelectWidth`]}),(0,i.jsx)(n,{treeData:a,popupMatchSelectWidth:e})]})}var j=[{prop:`treeData`,Demo:o,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`value`,Demo:s,code:`import { useState } from 'react';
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
}`},{prop:`defaultValue`,Demo:c,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`multiple`,Demo:u,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        multiple
      </label>
      <TreeSelect treeData={branches} multiple={enabled} />
    </>
  );
}`},{prop:`treeCheckable`,Demo:d,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        treeCheckable
      </label>
      <TreeSelect treeData={branches} treeDefaultExpandAll treeCheckable={enabled} />
    </>
  );
}`},{prop:`showSearch`,Demo:f,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSearch
      </label>
      <TreeSelect treeData={branches} showSearch={enabled} />
    </>
  );
}`},{prop:`treeDefaultExpandAll`,Demo:p,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        treeDefaultExpandAll
      </label>
      <TreeSelect treeData={branches} treeDefaultExpandAll={enabled} />
    </>
  );
}`},{prop:`treeDefaultExpandedKeys`,Demo:m,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`placeholder`,Demo:h,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`notFoundContent`,Demo:g,code:`import { TreeSelect } from 'atelier-ui/tree-select';

export default function NotFoundContentExample() {
  return <TreeSelect treeData={[]} notFoundContent="No matching studios" />;
}`},{prop:`disabled`,Demo:_,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <TreeSelect treeData={branches} disabled={enabled} />
    </>
  );
}`},{prop:`allowClear`,Demo:v,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
      <TreeSelect treeData={branches} defaultValue="orion" allowClear={enabled} />
    </>
  );
}`},{prop:`maxTagCount`,Demo:y,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`size`,Demo:b,code:`import { useState } from 'react';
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
      <TreeSelect treeData={branches} size={choices[choice]} />
    </>
  );
}`},{prop:`status`,Demo:x,code:`import { useState } from 'react';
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
      <TreeSelect treeData={branches} status={choices[choice]} />
    </>
  );
}`},{prop:`label`,Demo:S,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`hint`,Demo:C,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`error`,Demo:w,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`open`,Demo:T,code:`import { useState } from 'react';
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
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <TreeSelect treeData={branches} onOpenChange={setShown} open={shown} />
    </>
  );
}`},{prop:`onOpenChange`,Demo:E,code:`import { useState } from 'react';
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
}`},{prop:`placement`,Demo:D,code:`import { useState } from 'react';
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
      <TreeSelect treeData={branches} placement={choices[choice]} />
    </>
  );
}`},{prop:`popupClassName`,Demo:O,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`popupStyle`,Demo:k,code:`import { TreeSelect } from 'atelier-ui/tree-select';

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
}`},{prop:`popupMatchSelectWidth`,Demo:A,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        popupMatchSelectWidth
      </label>
      <TreeSelect treeData={branches} popupMatchSelectWidth={enabled} />
    </>
  );
}`}];export{j as default};