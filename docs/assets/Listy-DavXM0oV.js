import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{F as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=Array.from({length:32},(e,t)=>({id:t+1,name:`Studio ${t+1}`}));function o(){return(0,i.jsx)(n,{items:a.slice(0,6),renderItem:e=>e.name,height:144})}function s(){return(0,i.jsx)(n,{items:a,renderItem:(e,t)=>(0,i.jsxs)(`strong`,{children:[t+1,`. `,e.name]}),height:144})}function c(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,itemKey:e=>e.id})}function l(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:96})}function u(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,itemHeight:52})}function d(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`dynamicHeight`]}),(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,dynamicHeight:e})]})}function f(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,overscan:6})}function p(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,onEndReached:()=>t(`onEndReached`)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function m(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,onEndReached:()=>t(!0),endReachedThreshold:64}),(0,i.jsx)(`output`,{children:e?`End`:`↓`})]})}function h(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,onVisibleRangeChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function g(){return(0,i.jsx)(n,{items:a.slice(0,0),renderItem:e=>e.name,height:144,emptyText:`No projects`})}function _(){return(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,footer:(0,i.jsx)(`small`,{children:`Aurora Studio`})})}function v(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`split`]}),(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,split:e})]})}function y(){let e=(0,r.useRef)(null);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>e.current?.scrollTo(20),children:`→`}),(0,i.jsx)(n,{items:a,renderItem:e=>e.name,height:144,ref:e})]})}var b=[{prop:`items`,Demo:o,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemsExample() {
  return <Listy items={projects.slice(0, 6)} renderItem={(project) => project.name} height={144} />;
}`},{prop:`renderItem`,Demo:s,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function RenderItemExample() {
  return (
    <Listy
      items={projects}
      renderItem={(project, index) => (
        <strong>
          {index + 1}. {project.name}
        </strong>
      )}
      height={144}
    />
  );
}`},{prop:`itemKey`,Demo:c,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemKeyExample() {
  return (
    <Listy
      items={projects}
      renderItem={(project) => project.name}
      height={144}
      itemKey={(project) => project.id}
    />
  );
}`},{prop:`height`,Demo:l,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function HeightExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={96} />;
}`},{prop:`itemHeight`,Demo:u,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemHeightExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={144} itemHeight={52} />;
}`},{prop:`dynamicHeight`,Demo:d,code:`import { useState } from 'react';
import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function DynamicHeightExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        dynamicHeight
      </label>
      <Listy items={projects} renderItem={(project) => project.name} height={144} dynamicHeight={enabled} />
    </>
  );
}`},{prop:`overscan`,Demo:f,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function OverscanExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={144} overscan={6} />;
}`},{prop:`onEndReached`,Demo:p,code:`import { useState } from 'react';
import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function OnEndReachedExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Listy
        items={projects}
        renderItem={(project) => project.name}
        height={144}
        onEndReached={() => setResult('onEndReached')}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`endReachedThreshold`,Demo:m,code:`import { useState } from 'react';
import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function EndReachedThresholdExample() {
  const [reached, setReached] = useState(false);
  return (
    <>
      <Listy
        items={projects}
        renderItem={(project) => project.name}
        height={144}
        onEndReached={() => setReached(true)}
        endReachedThreshold={64}
      />
      <output>{reached ? 'End' : '↓'}</output>
    </>
  );
}`},{prop:`onVisibleRangeChange`,Demo:h,code:`import { useState } from 'react';
import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function OnVisibleRangeChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Listy
        items={projects}
        renderItem={(project) => project.name}
        height={144}
        onVisibleRangeChange={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`emptyText`,Demo:g,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function EmptyTextExample() {
  return (
    <Listy
      items={projects.slice(0, 0)}
      renderItem={(project) => project.name}
      height={144}
      emptyText="No projects"
    />
  );
}`},{prop:`footer`,Demo:_,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function FooterExample() {
  return (
    <Listy
      items={projects}
      renderItem={(project) => project.name}
      height={144}
      footer={<small>Aurora Studio</small>}
    />
  );
}`},{prop:`split`,Demo:v,code:`import { useState } from 'react';
import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function SplitExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        split
      </label>
      <Listy items={projects} renderItem={(project) => project.name} height={144} split={enabled} />
    </>
  );
}`},{prop:`ref`,Demo:y,code:`import { useRef } from 'react';
import { Listy, type ListyRef } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function RefExample() {
  const list = useRef<ListyRef>(null);
  return (
    <>
      <button type="button" onClick={() => list.current?.scrollTo(20)}>
        →
      </button>
      <Listy items={projects} renderItem={(project) => project.name} height={144} ref={list} />
    </>
  );
}`}];export{b as default};