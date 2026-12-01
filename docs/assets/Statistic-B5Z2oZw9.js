import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{K as r,Rt as i}from"./index-Xcosv4wj.js";var a=e(),o=t();function s(){return(0,o.jsx)(r,{value:1284.75,title:`Project settings`})}function c(){return(0,o.jsx)(r,{value:9248.5})}function l(){return(0,o.jsx)(r,{value:1284.75,precision:2})}function u(){return(0,o.jsx)(r,{value:1284.75,groupSeparator:` `})}function d(){return(0,o.jsx)(r,{value:1284.75,precision:2,decimalSeparator:`,`})}function f(){return(0,o.jsx)(r,{value:1284.75,prefix:`€`})}function p(){return(0,o.jsx)(r,{value:1284.75,suffix:` / mo`})}function m(){return(0,o.jsx)(r,{value:1284.75,formatter:e=>`$ ${e}`})}function h(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`loading`}),(0,o.jsx)(r,{value:1284.75,loading:e})]})}function g(){return(0,o.jsx)(r,{value:1284.75,valueStyle:{color:`rebeccapurple`,fontWeight:700}})}function _(){let e=[`up`,`down`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{className:`prop-demo__choice`,label:`trend`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{value:1284.75,trend:e[t]})]})}function v(){return(0,o.jsx)(r,{value:1284.75,trend:`up`,trendLabel:`+12%`})}function y(){let e=[`lg`,`sm`,`md`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(r,{value:1284.75,size:e[t]})]})}var b=[{prop:`title`,Demo:s,code:`import { Statistic } from 'atelier-ui/statistic';

export default function TitleExample() {
  return <Statistic value={1284.75} title="Project settings" />;
}`},{prop:`value`,Demo:c,code:`import { Statistic } from 'atelier-ui/statistic';

export default function ValueExample() {
  return <Statistic value={9248.5} />;
}`},{prop:`precision`,Demo:l,code:`import { Statistic } from 'atelier-ui/statistic';

export default function PrecisionExample() {
  return <Statistic value={1284.75} precision={2} />;
}`},{prop:`groupSeparator`,Demo:u,code:`import { Statistic } from 'atelier-ui/statistic';

export default function GroupSeparatorExample() {
  return <Statistic value={1284.75} groupSeparator=" " />;
}`},{prop:`decimalSeparator`,Demo:d,code:`import { Statistic } from 'atelier-ui/statistic';

export default function DecimalSeparatorExample() {
  return <Statistic value={1284.75} precision={2} decimalSeparator="," />;
}`},{prop:`prefix`,Demo:f,code:`import { Statistic } from 'atelier-ui/statistic';

export default function PrefixExample() {
  return <Statistic value={1284.75} prefix="€" />;
}`},{prop:`suffix`,Demo:p,code:`import { Statistic } from 'atelier-ui/statistic';

export default function SuffixExample() {
  return <Statistic value={1284.75} suffix=" / mo" />;
}`},{prop:`formatter`,Demo:m,code:`import { Statistic } from 'atelier-ui/statistic';

export default function FormatterExample() {
  return <Statistic value={1284.75} formatter={(value) => \`$ \${value}\`} />;
}`},{prop:`loading`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Statistic } from 'atelier-ui/statistic';

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <Statistic value={1284.75} loading={enabled} />
    </>
  );
}`},{prop:`valueStyle`,Demo:g,code:`import { Statistic } from 'atelier-ui/statistic';

export default function ValueStyleExample() {
  return <Statistic value={1284.75} valueStyle={{ color: 'rebeccapurple', fontWeight: 700 }} />;
}`},{prop:`trend`,Demo:_,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Statistic } from 'atelier-ui/statistic';

export default function TrendExample() {
  const choices = ['up', 'down'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="trend"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Statistic value={1284.75} trend={choices[choice]} />
    </>
  );
}`},{prop:`trendLabel`,Demo:v,code:`import { Statistic } from 'atelier-ui/statistic';

export default function TrendLabelExample() {
  return <Statistic value={1284.75} trend="up" trendLabel="+12%" />;
}`},{prop:`size`,Demo:y,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Statistic } from 'atelier-ui/statistic';

export default function SizeExample() {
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
      <Statistic value={1284.75} size={choices[choice]} />
    </>
  );
}`}];export{b as default};