import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{N as i}from"./index-Ccf7y596.js";var a=e(),o=t(),s=Array.from({length:32},(e,t)=>({id:t+1,name:`Studio ${t+1}`}));function c(){return(0,o.jsx)(i,{items:s.slice(0,6),renderItem:e=>e.name,height:144})}function l(){return(0,o.jsx)(i,{items:s,renderItem:(e,t)=>(0,o.jsxs)(`strong`,{children:[t+1,`. `,e.name]}),height:144})}function u(){return(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,itemKey:e=>e.id})}function d(){return(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:96})}function f(){return(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,itemHeight:52})}function p(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`dynamicHeight`}),(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,dynamicHeight:e})]})}function m(){return(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,overscan:6})}function h(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,onEndReached:()=>t(`onEndReached`)}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function g(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,onEndReached:()=>t(!0),endReachedThreshold:64}),(0,o.jsx)(`output`,{children:e?`End`:`↓`})]})}function _(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,onVisibleRangeChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function v(){return(0,o.jsx)(i,{items:s.slice(0,0),renderItem:e=>e.name,height:144,emptyText:`No projects`})}function y(){return(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,footer:(0,o.jsx)(`small`,{children:`Aurora Studio`})})}function b(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`split`}),(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,split:e})]})}function x(){let e=(0,a.useRef)(null);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>e.current?.scrollTo(20),children:`→`}),(0,o.jsx)(i,{items:s,renderItem:e=>e.name,height:144,ref:e})]})}var S=[{prop:`items`,Demo:c,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemsExample() {
  return <Listy items={projects.slice(0, 6)} renderItem={(project) => project.name} height={144} />;
}`},{prop:`renderItem`,Demo:l,code:`import { Listy } from 'atelier-ui/listy';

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
}`},{prop:`itemKey`,Demo:u,code:`import { Listy } from 'atelier-ui/listy';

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
}`},{prop:`height`,Demo:d,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function HeightExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={96} />;
}`},{prop:`itemHeight`,Demo:f,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemHeightExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={144} itemHeight={52} />;
}`},{prop:`dynamicHeight`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function DynamicHeightExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        dynamicHeight
      </Checkbox>
      <Listy items={projects} renderItem={(project) => project.name} height={144} dynamicHeight={enabled} />
    </>
  );
}`},{prop:`overscan`,Demo:m,code:`import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function OverscanExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={144} overscan={6} />;
}`},{prop:`onEndReached`,Demo:h,code:`import { useState } from 'react';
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
}`},{prop:`endReachedThreshold`,Demo:g,code:`import { useState } from 'react';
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
}`},{prop:`onVisibleRangeChange`,Demo:_,code:`import { useState } from 'react';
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
}`},{prop:`emptyText`,Demo:v,code:`import { Listy } from 'atelier-ui/listy';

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
}`},{prop:`footer`,Demo:y,code:`import { Listy } from 'atelier-ui/listy';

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
}`},{prop:`split`,Demo:b,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Listy } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function SplitExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        split
      </Checkbox>
      <Listy items={projects} renderItem={(project) => project.name} height={144} split={enabled} />
    </>
  );
}`},{prop:`ref`,Demo:x,code:`import { useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Listy, type ListyRef } from 'atelier-ui/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function RefExample() {
  const list = useRef<ListyRef>(null);
  return (
    <>
      <Button type="button" onClick={() => list.current?.scrollTo(20)}>
        →
      </Button>
      <Listy items={projects} renderItem={(project) => project.name} height={144} ref={list} />
    </>
  );
}`}];export{S as default};