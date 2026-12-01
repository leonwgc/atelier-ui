import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{vt as n}from"./index-Ccf7y596.js";var r=e(),i=t(),{MultiplePicker:a}=n;function o(){let[e,t]=(0,r.useState)([`2026-12-01`]);return(0,i.jsx)(a,{value:e,onChange:t})}function s(){let[e,t]=(0,r.useState)([]);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(a,{onChange:t}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e.join(`, `)||`—`})]})}function c(){return(0,i.jsx)(a,{defaultValue:[`2026-12-01`,`2026-12-05`]})}function l(){return(0,i.jsx)(a,{label:`Workshop dates`})}function u(){return(0,i.jsx)(a,{disabled:!0})}function d(){return(0,i.jsx)(a,{cellRender:e=>e.getDate()===1?(0,i.jsx)(`strong`,{children:`★`}):null})}function f(){return(0,i.jsx)(a,{disabledDate:e=>e.getDay()===0||e.getDay()===6})}var p=[{prop:`value`,Demo:o,code:`import { useState } from 'react';
import { DatePicker } from 'atelier-ui/date-picker';

const { MultiplePicker } = DatePicker;

export default function ValueExample() {
  const [dates, setDates] = useState(['2026-12-01']);
  return <MultiplePicker value={dates} onChange={setDates} />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { DatePicker } from 'atelier-ui/date-picker';

const { MultiplePicker } = DatePicker;

export default function OnChangeExample() {
  const [dates, setDates] = useState<string[]>([]);
  return <>
    <MultiplePicker onChange={setDates} />
    <output aria-live="polite">{dates.join(', ') || '—'}</output>
  </>;
}`},{prop:`defaultValue`,Demo:c,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { MultiplePicker } = DatePicker;

export default function DefaultValueExample() {
  return <MultiplePicker defaultValue={['2026-12-01', '2026-12-05']} />;
}`},{prop:`label`,Demo:l,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { MultiplePicker } = DatePicker;

export default function LabelExample() {
  return <MultiplePicker label="Workshop dates" />;
}`},{prop:`disabled`,Demo:u,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { MultiplePicker } = DatePicker;

export default function DisabledExample() {
  return <MultiplePicker disabled />;
}`},{prop:`cellRender`,Demo:d,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { MultiplePicker } = DatePicker;

export default function CellRenderExample() {
  return <MultiplePicker cellRender={date => date.getDate() === 1 ? <strong>★</strong> : null} />;
}`},{prop:`disabledDate`,Demo:f,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { MultiplePicker } = DatePicker;

export default function DisabledDateExample() {
  return <MultiplePicker disabledDate={date => date.getDay() === 0 || date.getDay() === 6} />;
}`}];export{p as default};