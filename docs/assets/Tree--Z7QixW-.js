import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{j as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=[{key:`studio`,title:`Studio`,children:[{key:`aurora`,title:`Aurora`},{key:`orion`,title:`Orion`}]}];function o(){return(0,i.jsx)(n,{treeData:[...a,{key:`design`,title:`Design`}],defaultExpandAll:!0})}function s(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`checkable`]}),(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,checkable:e})]})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`checkStrictly`]}),(0,i.jsx)(n,{treeData:a,checkable:!0,defaultExpandAll:!0,checkStrictly:e})]})}function l(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`selectable`]}),(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,selectable:e})]})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`multiple`]}),(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,multiple:e})]})}function d(){let[e,t]=(0,r.useState)([`studio`]);return(0,i.jsx)(n,{treeData:a,onExpand:t,expandedKeys:e})}function f(){return(0,i.jsx)(n,{treeData:a,defaultExpandedKeys:[`studio`]})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`defaultExpandAll`]}),(0,i.jsx)(n,{treeData:a,defaultExpandAll:e})]})}function m(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{treeData:a,onExpand:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function h(){let[e,t]=(0,r.useState)([`orion`]);return(0,i.jsx)(n,{treeData:a,onSelect:t,defaultExpandAll:!0,selectedKeys:e})}function g(){return(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,defaultSelectedKeys:[`orion`]})}function _(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,onSelect:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function v(){let[e,t]=(0,r.useState)([`aurora`]);return(0,i.jsx)(n,{treeData:a,onCheck:t,checkable:!0,defaultExpandAll:!0,checkedKeys:e})}function y(){return(0,i.jsx)(n,{treeData:a,checkable:!0,defaultExpandAll:!0,defaultCheckedKeys:[`aurora`]})}function b(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{treeData:a,checkable:!0,defaultExpandAll:!0,onCheck:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function x(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showLine`]}),(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,showLine:e})]})}function S(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showIcon`]}),(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,showIcon:e})]})}function C(){return(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,showIcon:!0,icon:`✦`})}function w(){return(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,switcherIcon:`▸`})}function T(){return(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,titleRender:e=>(0,i.jsx)(`strong`,{children:e.title})})}function E(){return(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,filterValue:`Aurora`})}function D(){let[e,t]=(0,r.useState)(!1);return(0,i.jsx)(n,{treeData:[{key:`studio`,title:`Studio`,isLeaf:!1,children:e?a[0].children:void 0}],loadData:async()=>{t(!0)}})}function O(){return(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,expandAction:`click`})}function k(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`blockNode`]}),(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,blockNode:e})]})}function A(){return(0,i.jsx)(n,{treeData:a,defaultExpandAll:!0,label:`Workspace`})}var j=[{prop:`treeData`,Demo:o,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`checkable`,Demo:s,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        checkable
      </label>
      <Tree treeData={branches} defaultExpandAll checkable={enabled} />
    </>
  );
}`},{prop:`checkStrictly`,Demo:c,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        checkStrictly
      </label>
      <Tree treeData={branches} checkable defaultExpandAll checkStrictly={enabled} />
    </>
  );
}`},{prop:`selectable`,Demo:l,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        selectable
      </label>
      <Tree treeData={branches} defaultExpandAll selectable={enabled} />
    </>
  );
}`},{prop:`multiple`,Demo:u,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        multiple
      </label>
      <Tree treeData={branches} defaultExpandAll multiple={enabled} />
    </>
  );
}`},{prop:`expandedKeys`,Demo:d,code:`import { useState } from 'react';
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
}`},{prop:`defaultExpandedKeys`,Demo:f,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`defaultExpandAll`,Demo:p,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        defaultExpandAll
      </label>
      <Tree treeData={branches} defaultExpandAll={enabled} />
    </>
  );
}`},{prop:`onExpand`,Demo:m,code:`import { useState } from 'react';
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
}`},{prop:`selectedKeys`,Demo:h,code:`import { useState } from 'react';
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
}`},{prop:`defaultSelectedKeys`,Demo:g,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`onSelect`,Demo:_,code:`import { useState } from 'react';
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
}`},{prop:`checkedKeys`,Demo:v,code:`import { useState } from 'react';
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
}`},{prop:`defaultCheckedKeys`,Demo:y,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`onCheck`,Demo:b,code:`import { useState } from 'react';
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
}`},{prop:`showLine`,Demo:x,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showLine
      </label>
      <Tree treeData={branches} defaultExpandAll showLine={enabled} />
    </>
  );
}`},{prop:`showIcon`,Demo:S,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showIcon
      </label>
      <Tree treeData={branches} defaultExpandAll showIcon={enabled} />
    </>
  );
}`},{prop:`icon`,Demo:C,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`switcherIcon`,Demo:w,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`titleRender`,Demo:T,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`filterValue`,Demo:E,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`loadData`,Demo:D,code:`import { useState } from 'react';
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
}`},{prop:`expandAction`,Demo:O,code:`import { Tree } from 'atelier-ui/tree';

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
}`},{prop:`blockNode`,Demo:k,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        blockNode
      </label>
      <Tree treeData={branches} defaultExpandAll blockNode={enabled} />
    </>
  );
}`},{prop:`label`,Demo:A,code:`import { Tree } from 'atelier-ui/tree';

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
}`}];export{j as default};