import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{P as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=Array.from({length:32},(e,t)=>({id:t+1,name:`Studio ${t+1}`}));function o(){return(0,i.jsx)(n,{items:a.slice(0,6),renderItem:e=>e.name,columns:3})}function s(){return(0,i.jsx)(n,{renderItem:e=>e.name,columns:3,dataSource:a.slice(0,6)})}function c(){return(0,i.jsx)(n,{items:a,renderItem:(e,t)=>(0,i.jsxs)(`strong`,{children:[t+1,`. `,e.name]}),columns:3})}function l(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,columns:3,itemKey:e=>e.id})}function u(){return(0,i.jsx)(n,{columns:3,children:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`article`,{children:`Aurora`}),(0,i.jsx)(`article`,{children:`Orion`}),(0,i.jsx)(`article`,{children:`Vega`})]})})}function d(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,columns:2})}function f(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,columns:3,gap:24})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`sequential`]}),(0,i.jsx)(n,{items:a,renderItem:e=>e.name,columns:3,sequential:e})]})}function m(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,renderItem:e=>e.name,columns:3,onLayout:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var h=[{prop:`items`,Demo:o,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemsExample() {
  return <Masonry items={projects.slice(0, 6)} renderItem={(project) => project.name} columns={3} />;
}`},{prop:`dataSource`,Demo:s,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function DataSourceExample() {
  return <Masonry renderItem={(project) => project.name} columns={3} dataSource={projects.slice(0, 6)} />;
}`},{prop:`renderItem`,Demo:c,code:`import { Masonry } from 'atelier-ui/masonry';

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
}`},{prop:`itemKey`,Demo:l,code:`import { Masonry } from 'atelier-ui/masonry';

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
}`},{prop:`children`,Demo:u,code:`import { Masonry } from 'atelier-ui/masonry';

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
}`},{prop:`columns`,Demo:d,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ColumnsExample() {
  return <Masonry items={projects} renderItem={(project) => project.name} columns={2} />;
}`},{prop:`gap`,Demo:f,code:`import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function GapExample() {
  return <Masonry items={projects} renderItem={(project) => project.name} columns={3} gap={24} />;
}`},{prop:`sequential`,Demo:p,code:`import { useState } from 'react';
import { Masonry } from 'atelier-ui/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function SequentialExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        sequential
      </label>
      <Masonry items={projects} renderItem={(project) => project.name} columns={3} sequential={enabled} />
    </>
  );
}`},{prop:`onLayout`,Demo:m,code:`import { useState } from 'react';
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
}`}];export{h as default};