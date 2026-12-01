import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{z as r}from"./index-Ccf7y596.js";var i=e(),a=t(),o=[{key:`aurora`,title:`Aurora`},{key:`orion`,title:`Orion`},{key:`vega`,title:`Vega`}];function s(){return(0,a.jsx)(r,{dataSource:o.slice(0,2)})}function c(){let[e,t]=(0,i.useState)([`orion`]);return(0,a.jsx)(r,{dataSource:o,onChange:t,targetKeys:e})}function l(){return(0,a.jsx)(r,{dataSource:o,defaultTargetKeys:[`orion`]})}function u(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{dataSource:o,onChange:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,i.useState)([`orion`]);return(0,a.jsx)(r,{dataSource:o,onSelectChange:(e,n)=>t([...e,...n]),selectedKeys:e})}function f(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{dataSource:o,onSelectChange:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){return(0,a.jsx)(r,{dataSource:o,titles:[`Available`,`Members`]})}function m(){return(0,a.jsx)(r,{dataSource:o,operations:[`Add →`,`← Remove`]})}function h(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`showSearch`}),(0,a.jsx)(r,{dataSource:o,showSearch:e})]})}function g(){return(0,a.jsx)(r,{dataSource:o,showSearch:!0,searchPlaceholder:`Find a project`})}function _(){return(0,a.jsx)(r,{dataSource:o,showSearch:!0,filterOption:(e,t)=>t.title.toLowerCase().startsWith(e.toLowerCase())})}function v(){return(0,a.jsx)(r,{dataSource:o,render:e=>(0,a.jsxs)(`strong`,{children:[`✦ `,e.title]})})}function y(){return(0,a.jsx)(r,{dataSource:o,footer:(e,t)=>(0,a.jsxs)(`small`,{children:[t.selected,` / `,t.total]})})}function b(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`showSelectAll`}),(0,a.jsx)(r,{dataSource:o,showSelectAll:e})]})}function x(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`oneWay`}),(0,a.jsx)(r,{dataSource:o,oneWay:e})]})}function S(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`disabled`}),(0,a.jsx)(r,{dataSource:o,disabled:e})]})}function C(){return(0,a.jsx)(r,{dataSource:o,listStyle:{minHeight:160}})}function w(){return(0,a.jsx)(r,{dataSource:[],notFoundContent:`No matching studios`})}var T=[{prop:`dataSource`,Demo:s,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function DataSourceExample() {
  return <Transfer dataSource={projects.slice(0, 2)} />;
}`},{prop:`targetKeys`,Demo:c,code:`import { useState } from 'react';
import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function TargetKeysExample() {
  const [value, setValue] = useState(['orion']);
  return <Transfer dataSource={projects} onChange={setValue} targetKeys={value} />;
}`},{prop:`defaultTargetKeys`,Demo:l,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function DefaultTargetKeysExample() {
  return <Transfer dataSource={projects} defaultTargetKeys={['orion']} />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`selectedKeys`,Demo:d,code:`import { useState } from 'react';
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
}`},{prop:`onSelectChange`,Demo:f,code:`import { useState } from 'react';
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
}`},{prop:`titles`,Demo:p,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function TitlesExample() {
  return <Transfer dataSource={projects} titles={['Available', 'Members']} />;
}`},{prop:`operations`,Demo:m,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function OperationsExample() {
  return <Transfer dataSource={projects} operations={['Add →', '← Remove']} />;
}`},{prop:`showSearch`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showSearch
      </Checkbox>
      <Transfer dataSource={projects} showSearch={enabled} />
    </>
  );
}`},{prop:`searchPlaceholder`,Demo:g,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function SearchPlaceholderExample() {
  return <Transfer dataSource={projects} showSearch searchPlaceholder="Find a project" />;
}`},{prop:`filterOption`,Demo:_,code:`import { Transfer } from 'atelier-ui/transfer';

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
}`},{prop:`render`,Demo:v,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function RenderExample() {
  return <Transfer dataSource={projects} render={(project) => <strong>✦ {project.title}</strong>} />;
}`},{prop:`footer`,Demo:y,code:`import { Transfer } from 'atelier-ui/transfer';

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
}`},{prop:`showSelectAll`,Demo:b,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showSelectAll
      </Checkbox>
      <Transfer dataSource={projects} showSelectAll={enabled} />
    </>
  );
}`},{prop:`oneWay`,Demo:x,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        oneWay
      </Checkbox>
      <Transfer dataSource={projects} oneWay={enabled} />
    </>
  );
}`},{prop:`disabled`,Demo:S,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Transfer dataSource={projects} disabled={enabled} />
    </>
  );
}`},{prop:`listStyle`,Demo:C,code:`import { Transfer } from 'atelier-ui/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export default function ListStyleExample() {
  return <Transfer dataSource={projects} listStyle={{ minHeight: 160 }} />;
}`},{prop:`notFoundContent`,Demo:w,code:`import { Transfer } from 'atelier-ui/transfer';

export default function NotFoundContentExample() {
  return <Transfer dataSource={[]} notFoundContent="No matching studios" />;
}`}];export{T as default};