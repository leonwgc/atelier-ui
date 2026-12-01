import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Z as n}from"./index-DP0TTGnL.js";var r=e(),i=t();function a(){let[e]=(0,r.useState)(()=>Date.now()+5e3);return(0,i.jsx)(n,{value:e})}function o(){let[e]=(0,r.useState)(()=>Date.now()+5e3);return(0,i.jsx)(n,{value:e,format:`mm:ss.SSS`})}function s(){let[e]=(0,r.useState)(()=>Date.now()+5e3),[t,a]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{value:e,onFinish:()=>a(`onFinish`)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:t||`—`})]})}function c(){let[e]=(0,r.useState)(()=>Date.now()+5e3),[t,a]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{value:e,onChange:e=>a(String(Math.ceil(e/1e3)))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:t||`—`})]})}function l(){let[e]=(0,r.useState)(()=>Date.now()+5e3),t=[`lg`,`sm`,`md`],[a,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:a,onChange:e=>o(Number(e.target.value)),children:t.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{value:e,size:t[a]})]})}function u(){let[e]=(0,r.useState)(()=>Date.now()+5e3),[t,a]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>a(e.target.checked)}),` `,`loading`]}),(0,i.jsx)(n,{value:e,loading:t})]})}function d(){let[e]=(0,r.useState)(()=>Date.now()+5e3);return(0,i.jsx)(n,{value:e,title:`Project settings`})}function f(){let[e]=(0,r.useState)(()=>Date.now()+5e3);return(0,i.jsx)(n,{value:e,prefix:`≈ `})}function p(){let[e]=(0,r.useState)(()=>Date.now()+5e3);return(0,i.jsx)(n,{value:e,suffix:` s`})}function m(){let[e]=(0,r.useState)(()=>Date.now()+5e3);return(0,i.jsx)(n,{value:e,valueStyle:{color:`rebeccapurple`,fontWeight:700}})}var h=[{prop:`value`,Demo:a,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function ValueExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} />;
}`},{prop:`format`,Demo:o,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function FormatExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} format="mm:ss.SSS" />;
}`},{prop:`onFinish`,Demo:s,code:`import { useState } from 'react';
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
}`},{prop:`onChange`,Demo:c,code:`import { useState } from 'react';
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
}`},{prop:`size`,Demo:l,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function SizeExample() {
  const [deadline] = useState(() => Date.now() + 5000);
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
      <Countdown value={deadline} size={choices[choice]} />
    </>
  );
}`},{prop:`loading`,Demo:u,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function LoadingExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
      <Countdown value={deadline} loading={enabled} />
    </>
  );
}`},{prop:`title`,Demo:d,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function TitleExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} title="Project settings" />;
}`},{prop:`prefix`,Demo:f,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function PrefixExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} prefix="≈ " />;
}`},{prop:`suffix`,Demo:p,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function SuffixExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} suffix=" s" />;
}`},{prop:`valueStyle`,Demo:m,code:`import { useState } from 'react';
import { Countdown } from 'atelier-ui/statistic';

export default function ValueStyleExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} valueStyle={{ color: 'rebeccapurple', fontWeight: 700 }} />;
}`}];export{h as default};