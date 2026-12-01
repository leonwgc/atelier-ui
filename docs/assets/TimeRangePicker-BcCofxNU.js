import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{J as n}from"./index-Xcosv4wj.js";var r=e(),i=t(),{RangePicker:a}=n;function o(){let[e,t]=(0,r.useState)([`09:00`,`10:00`]);return(0,i.jsx)(a,{value:e,onChange:t})}function s(){let[e,t]=(0,r.useState)([null,null]);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(a,{onChange:t}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e.join(` → `)})]})}function c(){return(0,i.jsx)(a,{defaultValue:[`09:00`,`10:00`]})}function l(){return(0,i.jsx)(a,{format:`HH:mm:ss`})}function u(){return(0,i.jsx)(a,{minTime:`09:00`})}function d(){return(0,i.jsx)(a,{maxTime:`18:00`})}function f(){return(0,i.jsx)(a,{labels:[`Office opens`,`Office closes`]})}function p(){return(0,i.jsx)(a,{disabled:!0,defaultValue:[`09:00`,`18:00`]})}var m=[{prop:`value`,Demo:o,code:`import { useState } from 'react';
import { TimePicker, type TimeRange } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function ValueExample() {
  const [range, setRange] = useState<TimeRange>(['09:00', '10:00']);
  return <RangePicker value={range} onChange={setRange} />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { TimePicker, type TimeRange } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function OnChangeExample() {
  const [range, setRange] = useState<TimeRange>([null, null]);
  return <>
    <RangePicker onChange={setRange} />
    <output aria-live="polite">{range.join(' → ')}</output>
  </>;
}`},{prop:`defaultValue`,Demo:c,code:`import { TimePicker } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function DefaultValueExample() {
  return <RangePicker defaultValue={['09:00', '10:00']} />;
}`},{prop:`format`,Demo:l,code:`import { TimePicker } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function FormatExample() {
  return <RangePicker format="HH:mm:ss" />;
}`},{prop:`minTime`,Demo:u,code:`import { TimePicker } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function MinTimeExample() {
  return <RangePicker minTime="09:00" />;
}`},{prop:`maxTime`,Demo:d,code:`import { TimePicker } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function MaxTimeExample() {
  return <RangePicker maxTime="18:00" />;
}`},{prop:`labels`,Demo:f,code:`import { TimePicker } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function LabelsExample() {
  return <RangePicker labels={['Office opens', 'Office closes']} />;
}`},{prop:`disabled`,Demo:p,code:`import { TimePicker } from 'atelier-ui/time-picker';

const { RangePicker } = TimePicker;

export default function DisabledExample() {
  return <RangePicker disabled defaultValue={['09:00', '18:00']} />;
}`}];export{m as default};