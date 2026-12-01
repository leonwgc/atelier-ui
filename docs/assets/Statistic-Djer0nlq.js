import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Q as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){return(0,i.jsx)(n,{value:1284.75,title:`Project settings`})}function o(){return(0,i.jsx)(n,{value:9248.5})}function s(){return(0,i.jsx)(n,{value:1284.75,precision:2})}function c(){return(0,i.jsx)(n,{value:1284.75,groupSeparator:` `})}function l(){return(0,i.jsx)(n,{value:1284.75,precision:2,decimalSeparator:`,`})}function u(){return(0,i.jsx)(n,{value:1284.75,prefix:`€`})}function d(){return(0,i.jsx)(n,{value:1284.75,suffix:` / mo`})}function f(){return(0,i.jsx)(n,{value:1284.75,formatter:e=>`$ ${e}`})}function p(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`loading`]}),(0,i.jsx)(n,{value:1284.75,loading:e})]})}function m(){return(0,i.jsx)(n,{value:1284.75,valueStyle:{color:`rebeccapurple`,fontWeight:700}})}function h(){let e=[`up`,`down`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`trend`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{value:1284.75,trend:e[t]})]})}function g(){return(0,i.jsx)(n,{value:1284.75,trend:`up`,trendLabel:`+12%`})}function _(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{value:1284.75,size:e[t]})]})}var v=[{prop:`title`,Demo:a,code:`import { Statistic } from 'atelier-ui/statistic';

export default function TitleExample() {
  return <Statistic value={1284.75} title="Project settings" />;
}`},{prop:`value`,Demo:o,code:`import { Statistic } from 'atelier-ui/statistic';

export default function ValueExample() {
  return <Statistic value={9248.5} />;
}`},{prop:`precision`,Demo:s,code:`import { Statistic } from 'atelier-ui/statistic';

export default function PrecisionExample() {
  return <Statistic value={1284.75} precision={2} />;
}`},{prop:`groupSeparator`,Demo:c,code:`import { Statistic } from 'atelier-ui/statistic';

export default function GroupSeparatorExample() {
  return <Statistic value={1284.75} groupSeparator=" " />;
}`},{prop:`decimalSeparator`,Demo:l,code:`import { Statistic } from 'atelier-ui/statistic';

export default function DecimalSeparatorExample() {
  return <Statistic value={1284.75} precision={2} decimalSeparator="," />;
}`},{prop:`prefix`,Demo:u,code:`import { Statistic } from 'atelier-ui/statistic';

export default function PrefixExample() {
  return <Statistic value={1284.75} prefix="€" />;
}`},{prop:`suffix`,Demo:d,code:`import { Statistic } from 'atelier-ui/statistic';

export default function SuffixExample() {
  return <Statistic value={1284.75} suffix=" / mo" />;
}`},{prop:`formatter`,Demo:f,code:`import { Statistic } from 'atelier-ui/statistic';

export default function FormatterExample() {
  return <Statistic value={1284.75} formatter={(value) => \`$ \${value}\`} />;
}`},{prop:`loading`,Demo:p,code:`import { useState } from 'react';
import { Statistic } from 'atelier-ui/statistic';

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
      <Statistic value={1284.75} loading={enabled} />
    </>
  );
}`},{prop:`valueStyle`,Demo:m,code:`import { Statistic } from 'atelier-ui/statistic';

export default function ValueStyleExample() {
  return <Statistic value={1284.75} valueStyle={{ color: 'rebeccapurple', fontWeight: 700 }} />;
}`},{prop:`trend`,Demo:h,code:`import { useState } from 'react';
import { Statistic } from 'atelier-ui/statistic';

export default function TrendExample() {
  const choices = ['up', 'down'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        trend{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Statistic value={1284.75} trend={choices[choice]} />
    </>
  );
}`},{prop:`trendLabel`,Demo:g,code:`import { Statistic } from 'atelier-ui/statistic';

export default function TrendLabelExample() {
  return <Statistic value={1284.75} trend="up" trendLabel="+12%" />;
}`},{prop:`size`,Demo:_,code:`import { useState } from 'react';
import { Statistic } from 'atelier-ui/statistic';

export default function SizeExample() {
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
      <Statistic value={1284.75} size={choices[choice]} />
    </>
  );
}`}];export{v as default};