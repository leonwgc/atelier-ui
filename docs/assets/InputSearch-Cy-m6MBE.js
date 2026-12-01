import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{Rt as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{label:`Search projects`,onSearch:t}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{label:`Search projects`,buttonLabel:`Find`,onSearch:t}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`loading`}),(0,o.jsx)(i,{label:`Search projects`,loading:e,onSearch:()=>t(!0)})]})}function u(){let e=[`outlined`,`filled`,`borderless`,`underlined`],[t,r]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{label:`variant`,className:`prop-demo__choice`,size:`sm`,options:e.map((e,t)=>({value:String(t),label:e})),value:String(t),onChange:e=>r(Number(e))}),(0,o.jsx)(i,{label:`Search members`,variant:e[t]})]})}function d(){return(0,o.jsx)(i,{label:`Search members`,showCount:!0,maxLength:32})}var f=[{prop:`onSearch`,Demo:s,code:`import { useState } from 'react';
import { InputSearch } from 'atelier-ui/input-search';

export default function OnSearchExample() {
  const [query, setQuery] = useState('');
  return <>
    <InputSearch label="Search projects" onSearch={setQuery} />
    <output aria-live="polite">{query || '—'}</output>
  </>;
}`},{prop:`buttonLabel`,Demo:c,code:`import { useState } from 'react';
import { InputSearch } from 'atelier-ui/input-search';

export default function ButtonLabelExample() {
  const [query, setQuery] = useState('');
  return <>
    <InputSearch label="Search projects" buttonLabel="Find" onSearch={setQuery} />
    <output aria-live="polite">{query || '—'}</output>
  </>;
}`},{prop:`loading`,Demo:l,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { InputSearch } from 'atelier-ui/input-search';

export default function LoadingExample() {
  const [loading, setLoading] = useState(false);
  return <>
    <Checkbox checked={loading} onChange={event => setLoading(event.target.checked)}>loading</Checkbox>
    <InputSearch label="Search projects" loading={loading} onSearch={() => setLoading(true)} />
  </>;
}`},{prop:`variant`,Demo:u,code:`import { Select } from 'atelier-ui/select';
import { useState } from 'react';
import { InputSearch } from 'atelier-ui/input-search';

export default function VariantExample() {
  const choices = ["outlined", "filled", "borderless", "underlined"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="variant" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <InputSearch label="Search members" variant={choices[index]} />
  </>;
}`},{prop:`showCount`,Demo:d,code:`import { InputSearch } from 'atelier-ui/input-search';

export default function ShowCountExample() {
  return <InputSearch label="Search members" showCount maxLength={32} />;
}`}];export{f as default};