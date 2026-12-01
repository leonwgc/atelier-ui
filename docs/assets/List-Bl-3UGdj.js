import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{P as i}from"./index-Ccf7y596.js";var a=e(),o=t(),s=Array.from({length:32},(e,t)=>({id:t+1,name:`Studio ${t+1}`}));function c(){return(0,o.jsx)(i,{dataSource:s.slice(0,6),renderItem:e=>e.name,height:160})}function l(){return(0,o.jsx)(i,{dataSource:s,renderItem:(e,t)=>(0,o.jsxs)(`strong`,{children:[t+1,`. `,e.name]}),height:160})}function u(){return(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,rowKey:e=>e.id})}function d(){return(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,header:(0,o.jsx)(`strong`,{children:`Projects`})})}function f(){return(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,footer:(0,o.jsx)(`small`,{children:`Aurora Studio`})})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`bordered`}),(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,bordered:e})]})}function m(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`split`}),(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,split:e})]})}function h(){let e=[`lg`,`sm`,`md`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,size:e[t]})]})}function g(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`loading`}),(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,loading:e})]})}function _(){return(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,loading:!0,loadingRows:4})}function v(){return(0,o.jsx)(i,{dataSource:s.slice(0,0),renderItem:e=>e.name,height:160,emptyText:`No projects`})}function y(){return(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,grid:{column:3,gutter:12}})}function b(){return(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,pagination:{pageSize:3}})}function x(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:160,onEndReached:()=>t(`onEndReached`)}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function S(){return(0,o.jsx)(i,{dataSource:s,renderItem:e=>e.name,height:96})}var C=[{prop:`dataSource`,Demo:c,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function DataSourceExample() {
  return <List dataSource={projects.slice(0, 6)} renderItem={(project) => project.name} height={160} />;
}`},{prop:`renderItem`,Demo:l,code:`import { List } from 'atelier-ui/list';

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
}`},{prop:`rowKey`,Demo:u,code:`import { List } from 'atelier-ui/list';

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
}`},{prop:`header`,Demo:d,code:`import { List } from 'atelier-ui/list';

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
}`},{prop:`footer`,Demo:f,code:`import { List } from 'atelier-ui/list';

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
}`},{prop:`bordered`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        bordered
      </Checkbox>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} bordered={enabled} />
    </>
  );
}`},{prop:`split`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function SplitExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        split
      </Checkbox>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} split={enabled} />
    </>
  );
}`},{prop:`size`,Demo:h,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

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
      <List
        dataSource={projects}
        renderItem={(project) => project.name}
        height={160}
        size={choices[choice]}
      />
    </>
  );
}`},{prop:`loading`,Demo:g,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} loading={enabled} />
    </>
  );
}`},{prop:`loadingRows`,Demo:_,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function LoadingRowsExample() {
  return (
    <List dataSource={projects} renderItem={(project) => project.name} height={160} loading loadingRows={4} />
  );
}`},{prop:`emptyText`,Demo:v,code:`import { List } from 'atelier-ui/list';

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
}`},{prop:`grid`,Demo:y,code:`import { List } from 'atelier-ui/list';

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
}`},{prop:`pagination`,Demo:b,code:`import { List } from 'atelier-ui/list';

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
}`},{prop:`onEndReached`,Demo:x,code:`import { useState } from 'react';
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
}`},{prop:`height`,Demo:S,code:`import { List } from 'atelier-ui/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function HeightExample() {
  return <List dataSource={projects} renderItem={(project) => project.name} height={96} />;
}`}];export{C as default};