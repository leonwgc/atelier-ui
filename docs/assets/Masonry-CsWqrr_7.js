import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{M as r}from"./index-Ccf7y596.js";var i=e(),a=t(),o=Array.from({length:32},(e,t)=>({id:t+1,name:`Studio ${t+1}`}));function s(){return(0,a.jsx)(r,{items:o.slice(0,6),renderItem:e=>e.name,columns:3})}function c(){return(0,a.jsx)(r,{renderItem:e=>e.name,columns:3,dataSource:o.slice(0,6)})}function l(){return(0,a.jsx)(r,{items:o,renderItem:(e,t)=>(0,a.jsxs)(`strong`,{children:[t+1,`. `,e.name]}),columns:3})}function u(){return(0,a.jsx)(r,{items:o,renderItem:e=>e.name,columns:3,itemKey:e=>e.id})}function d(){return(0,a.jsx)(r,{columns:3,children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`article`,{children:`Aurora`}),(0,a.jsx)(`article`,{children:`Orion`}),(0,a.jsx)(`article`,{children:`Vega`})]})})}function f(){return(0,a.jsx)(r,{items:o,renderItem:e=>e.name,columns:2})}function p(){return(0,a.jsx)(r,{items:o,renderItem:e=>e.name,columns:3,gap:24})}function m(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`sequential`}),(0,a.jsx)(r,{items:o,renderItem:e=>e.name,columns:3,sequential:e})]})}function h(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{items:o,renderItem:e=>e.name,columns:3,onLayout:e=>t(JSON.stringify(e))}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var g=[{prop:`items`,Demo:s,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemsExample() {
  return <Masonry items={projects.slice(0, 6)} renderItem={(project) => project.name} columns={3} />;
}`},{prop:`dataSource`,Demo:c,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function DataSourceExample() {
  return <Masonry renderItem={(project) => project.name} columns={3} dataSource={projects.slice(0, 6)} />;
}`},{prop:`renderItem`,Demo:l,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function RenderItemExample() {
  return (
    <Masonry
      items={projects}
      renderItem={(project, index) => (
        <strong>
          {index + 1}. {project.name}
        </strong>
      )}
      columns={3}
    />
  );
}`},{prop:`itemKey`,Demo:u,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemKeyExample() {
  return (
    <Masonry
      items={projects}
      renderItem={(project) => project.name}
      columns={3}
      itemKey={(project) => project.id}
    />
  );
}`},{prop:`children`,Demo:d,code:`import { Masonry } from 'atelier-ui/masonry';

export default function ChildrenExample() {
  return (
    <Masonry columns={3}>
      <>
        <article>Aurora</article>
        <article>Orion</article>
        <article>Vega</article>
      </>
    </Masonry>
  );
}`},{prop:`columns`,Demo:f,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ColumnsExample() {
  return <Masonry items={projects} renderItem={(project) => project.name} columns={2} />;
}`},{prop:`gap`,Demo:p,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function GapExample() {
  return <Masonry items={projects} renderItem={(project) => project.name} columns={3} gap={24} />;
}`},{prop:`sequential`,Demo:m,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function SequentialExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        sequential
      </Checkbox>
      <Masonry items={projects} renderItem={(project) => project.name} columns={3} sequential={enabled} />
    </>
  );
}`},{prop:`onLayout`,Demo:h,code:`import { useState } from 'react';
import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function OnLayoutExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Masonry
        items={projects}
        renderItem={(project) => project.name}
        columns={3}
        onLayout={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{g as default};