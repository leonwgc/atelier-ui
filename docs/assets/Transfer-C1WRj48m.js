import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{H as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=[{key:`aurora`,title:`Aurora`},{key:`orion`,title:`Orion`},{key:`vega`,title:`Vega`}];function o(){return(0,i.jsx)(n,{dataSource:a.slice(0,2)})}function s(){let[e,t]=(0,r.useState)([`orion`]);return(0,i.jsx)(n,{dataSource:a,onChange:t,targetKeys:e})}function c(){return(0,i.jsx)(n,{dataSource:a,defaultTargetKeys:[`orion`]})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{dataSource:a,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,r.useState)([`orion`]);return(0,i.jsx)(n,{dataSource:a,onSelectChange:(e,n)=>t([...e,...n]),selectedKeys:e})}function d(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{dataSource:a,onSelectChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){return(0,i.jsx)(n,{dataSource:a,titles:[`Available`,`Members`]})}function p(){return(0,i.jsx)(n,{dataSource:a,operations:[`Add →`,`← Remove`]})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showSearch`]}),(0,i.jsx)(n,{dataSource:a,showSearch:e})]})}function h(){return(0,i.jsx)(n,{dataSource:a,showSearch:!0,searchPlaceholder:`Find a project`})}function g(){return(0,i.jsx)(n,{dataSource:a,showSearch:!0,filterOption:(e,t)=>t.title.toLowerCase().startsWith(e.toLowerCase())})}function _(){return(0,i.jsx)(n,{dataSource:a,render:e=>(0,i.jsxs)(`strong`,{children:[`✦ `,e.title]})})}function v(){return(0,i.jsx)(n,{dataSource:a,footer:(e,t)=>(0,i.jsxs)(`small`,{children:[t.selected,` / `,t.total]})})}function y(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showSelectAll`]}),(0,i.jsx)(n,{dataSource:a,showSelectAll:e})]})}function b(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`oneWay`]}),(0,i.jsx)(n,{dataSource:a,oneWay:e})]})}function x(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`disabled`]}),(0,i.jsx)(n,{dataSource:a,disabled:e})]})}function S(){return(0,i.jsx)(n,{dataSource:a,listStyle:{minHeight:160}})}function C(){return(0,i.jsx)(n,{dataSource:[],notFoundContent:`No matching studios`})}var w=[{prop:`dataSource`,Demo:o,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function DataSourceExample() {
  return <Transfer dataSource={projects.slice(0, 2)} />;
}`},{prop:`targetKeys`,Demo:s,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function TargetKeysExample() {
  const [value, setValue] = useState(['orion']);
  return <Transfer dataSource={projects} onChange={setValue} targetKeys={value} />;
}`},{prop:`defaultTargetKeys`,Demo:c,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function DefaultTargetKeysExample() {
  return <Transfer dataSource={projects} defaultTargetKeys={['orion']} />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Transfer dataSource={projects} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`selectedKeys`,Demo:u,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function SelectedKeysExample() {
  const [value, setValue] = useState(['orion']);
  return (
    <Transfer
      dataSource={projects}
      onSelectChange={(left, right) => setValue([...left, ...right])}
      selectedKeys={value}
    />
  );
}`},{prop:`onSelectChange`,Demo:d,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function OnSelectChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Transfer dataSource={projects} onSelectChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`titles`,Demo:f,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function TitlesExample() {
  return <Transfer dataSource={projects} titles={['Available', 'Members']} />;
}`},{prop:`operations`,Demo:p,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function OperationsExample() {
  return <Transfer dataSource={projects} operations={['Add →', '← Remove']} />;
}`},{prop:`showSearch`,Demo:m,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function ShowSearchExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSearch
      </label>
      <Transfer dataSource={projects} showSearch={enabled} />
    </>
  );
}`},{prop:`searchPlaceholder`,Demo:h,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function SearchPlaceholderExample() {
  return <Transfer dataSource={projects} showSearch searchPlaceholder="Find a project" />;
}`},{prop:`filterOption`,Demo:g,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function FilterOptionExample() {
  return (
    <Transfer
      dataSource={projects}
      showSearch
      filterOption={(query, project) => project.title.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}`},{prop:`render`,Demo:_,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function RenderExample() {
  return <Transfer dataSource={projects} render={(project) => <strong>✦ {project.title}</strong>} />;
}`},{prop:`footer`,Demo:v,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function FooterExample() {
  return (
    <Transfer
      dataSource={projects}
      footer={(_direction, info) => (
        <small>
          {info.selected} / {info.total}
        </small>
      )}
    />
  );
}`},{prop:`showSelectAll`,Demo:y,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function ShowSelectAllExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSelectAll
      </label>
      <Transfer dataSource={projects} showSelectAll={enabled} />
    </>
  );
}`},{prop:`oneWay`,Demo:b,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function OneWayExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        oneWay
      </label>
      <Transfer dataSource={projects} oneWay={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:x,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Transfer dataSource={projects} disabled={enabled} />
    </>
  );
}`},{prop:`listStyle`,Demo:S,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function ListStyleExample() {
  return <Transfer dataSource={projects} listStyle={{ minHeight: 160 }} />;
}`},{prop:`notFoundContent`,Demo:C,code:`import { Transfer } from 'atelier-ui/transfer';

export default function NotFoundContentExample() {
  return <Transfer dataSource={[]} notFoundContent="No matching studios" />;
}`}];export{w as default};