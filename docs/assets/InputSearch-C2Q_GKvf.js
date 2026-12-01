import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{nn as n,on as r}from"./index-DklxuPHj.js";var i=e(),a=t();function o(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{label:`Search projects`,onSearch:t}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function s(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{label:`Search projects`,buttonLabel:`Find`,onSearch:t}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`loading`}),(0,a.jsx)(r,{label:`Search projects`,loading:e,onSearch:()=>t(!0)})]})}var l=[{prop:`onSearch`,Demo:o,code:`import { useState } from 'react';
import { InputSearch } from 'atelier-ui/input-search';

export default function OnSearchExample() {
  const [query, setQuery] = useState('');
  return <>
    <InputSearch label="Search projects" onSearch={setQuery} />
    <output aria-live="polite">{query || '—'}</output>
  </>;
}`},{prop:`buttonLabel`,Demo:s,code:`import { useState } from 'react';
import { InputSearch } from 'atelier-ui/input-search';

export default function ButtonLabelExample() {
  const [query, setQuery] = useState('');
  return <>
    <InputSearch label="Search projects" buttonLabel="Find" onSearch={setQuery} />
    <output aria-live="polite">{query || '—'}</output>
  </>;
}`},{prop:`loading`,Demo:c,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { InputSearch } from 'atelier-ui/input-search';

export default function LoadingExample() {
  const [loading, setLoading] = useState(false);
  return <>
    <Checkbox checked={loading} onChange={event => setLoading(event.target.checked)}>loading</Checkbox>
    <InputSearch label="Search projects" loading={loading} onSearch={() => setLoading(true)} />
  </>;
}`}];export{l as default};