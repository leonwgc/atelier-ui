import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{vt as n}from"./index-Ccf7y596.js";var r=e(),i=t(),{RangePicker:a}=n;function o(){let[e,t]=(0,r.useState)([`2026-12-01`,`2026-12-15`]);return(0,i.jsx)(a,{value:e,onChange:t})}function s(){let[e,t]=(0,r.useState)([``,``]);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(a,{onChange:t}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e.join(` → `)})]})}function c(){return(0,i.jsx)(a,{defaultValue:[`2026-12-01`,`2026-12-15`]})}function l(){return(0,i.jsx)(a,{min:`2026-12-01`})}function u(){return(0,i.jsx)(a,{max:`2026-12-31`})}function d(){return(0,i.jsx)(a,{labels:[`Check-in`,`Check-out`]})}function f(){return(0,i.jsx)(a,{disabled:!0,defaultValue:[`2026-12-01`,`2026-12-15`]})}function p(){return(0,i.jsx)(a,{picker:`month`})}var m=[{prop:`value`,Demo:o,code:`import { useState } from 'react';
import { DatePicker, type DateRange } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function ValueExample() {
  const [range, setRange] = useState<DateRange>(['2026-12-01', '2026-12-15']);
  return <RangePicker value={range} onChange={setRange} />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { DatePicker, type DateRange } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function OnChangeExample() {
  const [dates, setDates] = useState<DateRange>(['', '']);
  return <>
    <RangePicker onChange={setDates} />
    <output aria-live="polite">{dates.join(' → ')}</output>
  </>;
}`},{prop:`defaultValue`,Demo:c,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function DefaultValueExample() {
  return <RangePicker defaultValue={['2026-12-01', '2026-12-15']} />;
}`},{prop:`min`,Demo:l,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function MinExample() {
  return <RangePicker min="2026-12-01" />;
}`},{prop:`max`,Demo:u,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function MaxExample() {
  return <RangePicker max="2026-12-31" />;
}`},{prop:`labels`,Demo:d,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function LabelsExample() {
  return <RangePicker labels={['Check-in', 'Check-out']} />;
}`},{prop:`disabled`,Demo:f,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function DisabledExample() {
  return <RangePicker disabled defaultValue={['2026-12-01', '2026-12-15']} />;
}`},{prop:`picker`,Demo:p,code:`import { DatePicker } from 'atelier-ui/date-picker';

const { RangePicker } = DatePicker;

export default function PickerExample() {
  return <RangePicker picker="month" />;
}`}];export{m as default};