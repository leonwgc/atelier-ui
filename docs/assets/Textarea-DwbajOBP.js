import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Textarea-XI4-aKuO.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{label:`Workspace`})}function o(){return(0,i.jsx)(n,{label:`Project`,hint:`Use a short name`})}function s(){return(0,i.jsx)(n,{label:`Project`,error:`A project name is required`})}function c(){let[e,t]=(0,r.useState)(`Aurora`);return(0,i.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value),value:e})}function l(){return(0,i.jsx)(n,{label:`Project`,defaultValue:`Aurora`})}function u(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{label:`Project`,onChange:e=>t(e.target.value)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){return(0,i.jsx)(n,{label:`Project`,placeholder:`Aurora Studio`})}function f(){return(0,i.jsx)(n,{label:`Project`,rows:4})}function p(){return(0,i.jsx)(n,{label:`Project`,disabled:!0})}function m(){return(0,i.jsx)(n,{label:`Project`,maxLength:8})}function h(){return(0,i.jsx)(n,{label:`Release notes`,autoSize:{minRows:2,maxRows:5},placeholder:`Add one change per line`})}function g(){return(0,i.jsx)(n,{label:`Project summary`,showCount:!0,maxLength:80})}var _=[{prop:`label`,Demo:a,code:`import { Textarea } from 'atelier-ui/textarea';

export default function LabelExample() {
  return <Textarea label="Workspace" />;
}`},{prop:`hint`,Demo:o,code:`import { Textarea } from 'atelier-ui/textarea';

export default function HintExample() {
  return <Textarea label="Project" hint="Use a short name" />;
}`},{prop:`error`,Demo:s,code:`import { Textarea } from 'atelier-ui/textarea';

export default function ErrorExample() {
  return <Textarea label="Project" error="A project name is required" />;
}`},{prop:`value`,Demo:c,code:`import { useState } from 'react';
import { Textarea } from 'atelier-ui/textarea';

export default function ValueExample() {
  const [value, setValue] = useState('Aurora');
  return <Textarea label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}`},{prop:`defaultValue`,Demo:l,code:`import { Textarea } from 'atelier-ui/textarea';

export default function DefaultValueExample() {
  return <Textarea label="Project" defaultValue="Aurora" />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { Textarea } from 'atelier-ui/textarea';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Textarea label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`placeholder`,Demo:d,code:`import { Textarea } from 'atelier-ui/textarea';

export default function PlaceholderExample() {
  return <Textarea label="Project" placeholder="Aurora Studio" />;
}`},{prop:`rows`,Demo:f,code:`import { Textarea } from 'atelier-ui/textarea';

export default function RowsExample() {
  return <Textarea label="Project" rows={4} />;
}`},{prop:`disabled`,Demo:p,code:`import { Textarea } from 'atelier-ui/textarea';

export default function DisabledExample() {
  return <Textarea label="Project" disabled />;
}`},{prop:`maxLength`,Demo:m,code:`import { Textarea } from 'atelier-ui/textarea';

export default function MaxLengthExample() {
  return <Textarea label="Project" maxLength={8} />;
}`},{prop:`autoSize`,Demo:h,code:`import { Textarea } from 'atelier-ui/textarea';

export default function AutoSizeExample() {
  return <Textarea label="Release notes" autoSize={{ minRows: 2, maxRows: 5 }} placeholder="Add one change per line" />;
}`},{prop:`showCount`,Demo:g,code:`import { Textarea } from 'atelier-ui/textarea';

export default function ShowCountExample() {
  return <Textarea label="Project summary" showCount maxLength={80} />;
}`}];export{_ as default};