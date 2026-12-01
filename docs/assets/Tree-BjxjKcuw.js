import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{j as n,nn as r}from"./index-DklxuPHj.js";var i=e(),a=t(),o=[{key:`studio`,title:`Studio`,children:[{key:`aurora`,title:`Aurora`},{key:`orion`,title:`Orion`}]}];function s(){return(0,a.jsx)(n,{treeData:[...o,{key:`design`,title:`Design`}],defaultExpandAll:!0})}function c(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`checkable`}),(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,checkable:e})]})}function l(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`checkStrictly`}),(0,a.jsx)(n,{treeData:o,checkable:!0,defaultExpandAll:!0,checkStrictly:e})]})}function u(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`selectable`}),(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,selectable:e})]})}function d(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`multiple`}),(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,multiple:e})]})}function f(){let[e,t]=(0,i.useState)([`studio`]);return(0,a.jsx)(n,{treeData:o,onExpand:t,expandedKeys:e})}function p(){return(0,a.jsx)(n,{treeData:o,defaultExpandedKeys:[`studio`]})}function m(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`defaultExpandAll`}),(0,a.jsx)(n,{treeData:o,defaultExpandAll:e})]})}function h(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{treeData:o,onExpand:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function g(){let[e,t]=(0,i.useState)([`orion`]);return(0,a.jsx)(n,{treeData:o,onSelect:t,defaultExpandAll:!0,selectedKeys:e})}function _(){return(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,defaultSelectedKeys:[`orion`]})}function v(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,onSelect:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function y(){let[e,t]=(0,i.useState)([`aurora`]);return(0,a.jsx)(n,{treeData:o,onCheck:t,checkable:!0,defaultExpandAll:!0,checkedKeys:e})}function b(){return(0,a.jsx)(n,{treeData:o,checkable:!0,defaultExpandAll:!0,defaultCheckedKeys:[`aurora`]})}function x(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{treeData:o,checkable:!0,defaultExpandAll:!0,onCheck:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function S(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`showLine`}),(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,showLine:e})]})}function C(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`showIcon`}),(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,showIcon:e})]})}function w(){return(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,showIcon:!0,icon:`✦`})}function T(){return(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,switcherIcon:`▸`})}function E(){return(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,titleRender:e=>(0,a.jsx)(`strong`,{children:e.title})})}function D(){return(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,filterValue:`Aurora`})}function O(){let[e,t]=(0,i.useState)(!1);return(0,a.jsx)(n,{treeData:[{key:`studio`,title:`Studio`,isLeaf:!1,children:e?o[0].children:void 0}],loadData:async()=>{t(!0)}})}function k(){return(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,expandAction:`click`})}function A(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`blockNode`}),(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,blockNode:e})]})}function j(){return(0,a.jsx)(n,{treeData:o,defaultExpandAll:!0,label:`Workspace`})}var M=[{prop:`treeData`,Demo:s,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function TreeDataExample() {
  return <Tree treeData={[...branches, { key: 'design', title: 'Design' }]} defaultExpandAll />;
}`},{prop:`checkable`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function CheckableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        checkable
      </Checkbox>
      <Tree treeData={branches} defaultExpandAll checkable={enabled} />
    </>
  );
}`},{prop:`checkStrictly`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function CheckStrictlyExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        checkStrictly
      </Checkbox>
      <Tree treeData={branches} checkable defaultExpandAll checkStrictly={enabled} />
    </>
  );
}`},{prop:`selectable`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function SelectableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        selectable
      </Checkbox>
      <Tree treeData={branches} defaultExpandAll selectable={enabled} />
    </>
  );
}`},{prop:`multiple`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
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
      <Tree treeData={branches} defaultExpandAll multiple={enabled} />
    </>
  );
}`},{prop:`expandedKeys`,Demo:f,code:`import { useState } from 'react';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function ExpandedKeysExample() {
  const [value, setValue] = useState(['studio']);
  return <Tree treeData={branches} onExpand={setValue} expandedKeys={value} />;
}`},{prop:`defaultExpandedKeys`,Demo:p,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function DefaultExpandedKeysExample() {
  return <Tree treeData={branches} defaultExpandedKeys={['studio']} />;
}`},{prop:`defaultExpandAll`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function DefaultExpandAllExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        defaultExpandAll
      </Checkbox>
      <Tree treeData={branches} defaultExpandAll={enabled} />
    </>
  );
}`},{prop:`onExpand`,Demo:h,code:`import { useState } from 'react';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function OnExpandExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tree treeData={branches} onExpand={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`selectedKeys`,Demo:g,code:`import { useState } from 'react';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function SelectedKeysExample() {
  const [value, setValue] = useState(['orion']);
  return <Tree treeData={branches} onSelect={setValue} defaultExpandAll selectedKeys={value} />;
}`},{prop:`defaultSelectedKeys`,Demo:_,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function DefaultSelectedKeysExample() {
  return <Tree treeData={branches} defaultExpandAll defaultSelectedKeys={['orion']} />;
}`},{prop:`onSelect`,Demo:v,code:`import { useState } from 'react';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tree treeData={branches} defaultExpandAll onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`checkedKeys`,Demo:y,code:`import { useState } from 'react';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function CheckedKeysExample() {
  const [value, setValue] = useState(['aurora']);
  return <Tree treeData={branches} onCheck={setValue} checkable defaultExpandAll checkedKeys={value} />;
}`},{prop:`defaultCheckedKeys`,Demo:b,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function DefaultCheckedKeysExample() {
  return <Tree treeData={branches} checkable defaultExpandAll defaultCheckedKeys={['aurora']} />;
}`},{prop:`onCheck`,Demo:x,code:`import { useState } from 'react';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function OnCheckExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tree
        treeData={branches}
        checkable
        defaultExpandAll
        onCheck={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`showLine`,Demo:S,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function ShowLineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showLine
      </Checkbox>
      <Tree treeData={branches} defaultExpandAll showLine={enabled} />
    </>
  );
}`},{prop:`showIcon`,Demo:C,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function ShowIconExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showIcon
      </Checkbox>
      <Tree treeData={branches} defaultExpandAll showIcon={enabled} />
    </>
  );
}`},{prop:`icon`,Demo:w,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function IconExample() {
  return <Tree treeData={branches} defaultExpandAll showIcon icon="✦" />;
}`},{prop:`switcherIcon`,Demo:T,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function SwitcherIconExample() {
  return <Tree treeData={branches} defaultExpandAll switcherIcon="▸" />;
}`},{prop:`titleRender`,Demo:E,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function TitleRenderExample() {
  return <Tree treeData={branches} defaultExpandAll titleRender={(node) => <strong>{node.title}</strong>} />;
}`},{prop:`filterValue`,Demo:D,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function FilterValueExample() {
  return <Tree treeData={branches} defaultExpandAll filterValue="Aurora" />;
}`},{prop:`loadData`,Demo:O,code:`import { useState } from 'react';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function LoadDataExample() {
  const [loaded, setLoaded] = useState(false);
  return (
    <Tree
      treeData={[
        {
          key: 'studio',
          title: 'Studio',
          isLeaf: false,
          children: loaded ? branches[0].children : undefined,
        },
      ]}
      loadData={async () => {
        setLoaded(true);
      }}
    />
  );
}`},{prop:`expandAction`,Demo:k,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function ExpandActionExample() {
  return <Tree treeData={branches} defaultExpandAll expandAction="click" />;
}`},{prop:`blockNode`,Demo:A,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function BlockNodeExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        blockNode
      </Checkbox>
      <Tree treeData={branches} defaultExpandAll blockNode={enabled} />
    </>
  );
}`},{prop:`label`,Demo:j,code:`import { Tree } from 'atelier-ui/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export default function LabelExample() {
  return <Tree treeData={branches} defaultExpandAll label="Workspace" />;
}`}];export{M as default};