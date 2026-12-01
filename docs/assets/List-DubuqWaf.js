import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{I as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=Array.from({length:32},(e,t)=>({id:t+1,name:`Studio ${t+1}`}));function o(){return(0,i.jsx)(n,{dataSource:a.slice(0,6),renderItem:e=>e.name,height:160})}function s(){return(0,i.jsx)(n,{dataSource:a,renderItem:(e,t)=>(0,i.jsxs)(`strong`,{children:[t+1,`. `,e.name]}),height:160})}function c(){return(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,rowKey:e=>e.id})}function l(){return(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,header:(0,i.jsx)(`strong`,{children:`Projects`})})}function u(){return(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,footer:(0,i.jsx)(`small`,{children:`Aurora Studio`})})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`bordered`]}),(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,bordered:e})]})}function f(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`split`]}),(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,split:e})]})}function p(){let e=[`lg`,`sm`,`md`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,size:e[t]})]})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`loading`]}),(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,loading:e})]})}function h(){return(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,loading:!0,loadingRows:4})}function g(){return(0,i.jsx)(n,{dataSource:a.slice(0,0),renderItem:e=>e.name,height:160,emptyText:`No projects`})}function _(){return(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,grid:{column:3,gutter:12}})}function v(){return(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,pagination:{pageSize:3}})}function y(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:160,onEndReached:()=>t(`onEndReached`)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function b(){return(0,i.jsx)(n,{dataSource:a,renderItem:e=>e.name,height:96})}var x=[{prop:`dataSource`,Demo:o,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function DataSourceExample() {
  return <List dataSource={projects.slice(0, 6)} renderItem={(project) => project.name} height={160} />;
}`},{prop:`renderItem`,Demo:s,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function RenderItemExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project, index) => (
        <strong>
          {index + 1}. {project.name}
        </strong>
      )}
      height={160}
    />
  );
}`},{prop:`rowKey`,Demo:c,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function RowKeyExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      rowKey={(project) => project.id}
    />
  );
}`},{prop:`header`,Demo:l,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function HeaderExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      header={<strong>Projects</strong>}
    />
  );
}`},{prop:`footer`,Demo:u,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function FooterExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      footer={<small>Aurora Studio</small>}
    />
  );
}`},{prop:`bordered`,Demo:d,code:`import { useState } from 'react';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        bordered
      </label>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} bordered={enabled} />
    </>
  );
}`},{prop:`split`,Demo:f,code:`import { useState } from 'react';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function SplitExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        split
      </label>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} split={enabled} />
    </>
  );
}`},{prop:`size`,Demo:p,code:`import { useState } from 'react';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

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
      <List
        dataSource={projects}
        renderItem={(project) => project.name}
        height={160}
        size={choices[choice]}
      />
    </>
  );
}`},{prop:`loading`,Demo:m,code:`import { useState } from 'react';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} loading={enabled} />
    </>
  );
}`},{prop:`loadingRows`,Demo:h,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function LoadingRowsExample() {
  return (
    <List dataSource={projects} renderItem={(project) => project.name} height={160} loading loadingRows={4} />
  );
}`},{prop:`emptyText`,Demo:g,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function EmptyTextExample() {
  return (
    <List
      dataSource={projects.slice(0, 0)}
      renderItem={(project) => project.name}
      height={160}
      emptyText="No projects"
    />
  );
}`},{prop:`grid`,Demo:_,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function GridExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      grid={{ column: 3, gutter: 12 }}
    />
  );
}`},{prop:`pagination`,Demo:v,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function PaginationExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      pagination={{ pageSize: 3 }}
    />
  );
}`},{prop:`onEndReached`,Demo:y,code:`import { useState } from 'react';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function OnEndReachedExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <List
        dataSource={projects}
        renderItem={(project) => project.name}
        height={160}
        onEndReached={() => setResult('onEndReached')}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`height`,Demo:b,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function HeightExample() {
  return <List dataSource={projects} renderItem={(project) => project.name} height={96} />;
}`}];export{x as default};