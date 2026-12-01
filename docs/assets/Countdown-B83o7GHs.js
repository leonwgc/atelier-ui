import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{Z as r,nn as i}from"./index-DklxuPHj.js";var a=e(),o=t();function s(){let[e]=(0,a.useState)(()=>Date.now()+5e3);return(0,o.jsx)(r,{value:e})}function c(){let[e]=(0,a.useState)(()=>Date.now()+5e3);return(0,o.jsx)(r,{value:e,format:`mm:ss.SSS`})}function l(){let[e]=(0,a.useState)(()=>Date.now()+5e3),[t,n]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{value:e,onFinish:()=>n(`onFinish`)}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:t||`—`})]})}function u(){let[e]=(0,a.useState)(()=>Date.now()+5e3),[t,n]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{value:e,onChange:e=>n(String(Math.ceil(e/1e3)))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:t||`—`})]})}function d(){let[e]=(0,a.useState)(()=>Date.now()+5e3),t=[`lg`,`sm`,`md`],[i,s]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:t.map((e,t)=>({label:String(e),value:String(t)})),value:String(i),onChange:e=>s(Number(e))}),(0,o.jsx)(r,{value:e,size:t[i]})]})}function f(){let[e]=(0,a.useState)(()=>Date.now()+5e3),[t,n]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{checked:t,onChange:e=>n(e.target.checked),children:`loading`}),(0,o.jsx)(r,{value:e,loading:t})]})}function p(){let[e]=(0,a.useState)(()=>Date.now()+5e3);return(0,o.jsx)(r,{value:e,title:`Project settings`})}function m(){let[e]=(0,a.useState)(()=>Date.now()+5e3);return(0,o.jsx)(r,{value:e,prefix:`≈ `})}function h(){let[e]=(0,a.useState)(()=>Date.now()+5e3);return(0,o.jsx)(r,{value:e,suffix:` s`})}function g(){let[e]=(0,a.useState)(()=>Date.now()+5e3);return(0,o.jsx)(r,{value:e,valueStyle:{color:`rebeccapurple`,fontWeight:700}})}var _=[{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function ValueExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} />;
}`},{prop:`format`,Demo:c,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function FormatExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} format="mm:ss.SSS" />;
}`},{prop:`onFinish`,Demo:l,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function OnFinishExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const [result, setResult] = useState('');
  return (
    <>
      <Countdown value={deadline} onFinish={() => setResult('onFinish')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function OnChangeExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const [result, setResult] = useState('');
  return (
    <>
      <Countdown value={deadline} onChange={(remaining) => setResult(String(Math.ceil(remaining / 1000)))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`size`,Demo:d,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Countdown } from 'atelier-ui/statistic';

export default function SizeExample() {
  const [deadline] = useState(() => Date.now() + 5000);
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
      <Countdown value={deadline} size={choices[choice]} />
    </>
  );
}`},{prop:`loading`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Countdown } from 'atelier-ui/statistic';

export default function LoadingExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <Countdown value={deadline} loading={enabled} />
    </>
  );
}`},{prop:`title`,Demo:p,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function TitleExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} title="Project settings" />;
}`},{prop:`prefix`,Demo:m,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function PrefixExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} prefix="≈ " />;
}`},{prop:`suffix`,Demo:h,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function SuffixExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} suffix=" s" />;
}`},{prop:`valueStyle`,Demo:g,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function ValueStyleExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} valueStyle={{ color: 'rebeccapurple', fontWeight: 700 }} />;
}`}];export{_ as default};