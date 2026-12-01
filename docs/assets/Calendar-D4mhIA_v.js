import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{t as i}from"./Calendar-B32RJnH2.js";import{Rt as a}from"./index-Xcosv4wj.js";var o=e(),s=t();function c(){let[e,t]=(0,o.useState)(new Date(2026,4,12));return(0,s.jsx)(i,{onChange:t,value:e})}function l(){return(0,s.jsx)(i,{defaultValue:new Date(2026,4,12)})}function u(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{onChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{onPanelChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{onSelect:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){let[e,t]=(0,o.useState)(`year`);return(0,s.jsx)(i,{onPanelChange:(e,n)=>t(n),mode:e})}function m(){let e=[`year`,`month`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{className:`prop-demo__choice`,label:`defaultMode`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(i,{defaultMode:e[t]})]})}function h(){return(0,s.jsx)(i,{fullscreen:!1})}function g(){return(0,s.jsx)(i,{cellRender:(e,t)=>(0,s.jsxs)(`span`,{children:[e.getDate(),t.today&&` ★`]})})}function _(){return(0,s.jsx)(i,{disabledDate:e=>e.getDay()===0})}function v(){return(0,s.jsx)(i,{defaultValue:new Date(2026,4,10),validRange:[new Date(2026,4,1),new Date(2026,4,20)]})}function y(){let e=[0,1],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{className:`prop-demo__choice`,label:`firstDayOfWeek`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(i,{firstDayOfWeek:e[t]})]})}function b(){return(0,s.jsx)(i,{weekdayLabels:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`]})}function x(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`showToday`}),(0,s.jsx)(i,{showToday:e})]})}function S(){return(0,s.jsx)(i,{headerRender:({value:e,onChange:t})=>(0,s.jsxs)(n,{onClick:()=>t(new Date(e.getFullYear(),e.getMonth()+1,1)),children:[e.toLocaleDateString(),` →`]})})}function C(){return(0,s.jsx)(i,{defaultValue:new Date(2026,11,1),selectedDates:[new Date(2026,11,2),new Date(2026,11,7)],fullscreen:!1})}var w=[{prop:`value`,Demo:c,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function ValueExample() {
  const [value, setValue] = useState(new Date(2026, 4, 12));
  return <Calendar onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:l,code:`import { Calendar } from 'atelier-ui/calendar';

export default function DefaultValueExample() {
  return <Calendar defaultValue={new Date(2026, 4, 12)} />;
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onPanelChange`,Demo:d,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function OnPanelChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onPanelChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onSelect`,Demo:f,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`mode`,Demo:p,code:`import { useState } from 'react';
import { Calendar, type CalendarMode } from 'atelier-ui/calendar';

export default function ModeExample() {
  const [value, setValue] = useState<CalendarMode>('year');
  return <Calendar onPanelChange={(_date, mode) => setValue(mode)} mode={value} />;
}`},{prop:`defaultMode`,Demo:m,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Calendar } from 'atelier-ui/calendar';

export default function DefaultModeExample() {
  const choices = ['year', 'month'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="defaultMode"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Calendar defaultMode={choices[choice]} />
    </>
  );
}`},{prop:`fullscreen`,Demo:h,code:`import { Calendar } from 'atelier-ui/calendar';

export default function FullscreenExample() {
  return <Calendar fullscreen={false} />;
}`},{prop:`cellRender`,Demo:g,code:`import { Calendar } from 'atelier-ui/calendar';

export default function CellRenderExample() {
  return (
    <Calendar
      cellRender={(date, info) => (
        <span>
          {date.getDate()}
          {info.today && ' ★'}
        </span>
      )}
    />
  );
}`},{prop:`disabledDate`,Demo:_,code:`import { Calendar } from 'atelier-ui/calendar';

export default function DisabledDateExample() {
  return <Calendar disabledDate={(date) => date.getDay() === 0} />;
}`},{prop:`validRange`,Demo:v,code:`import { Calendar } from 'atelier-ui/calendar';

export default function ValidRangeExample() {
  return (
    <Calendar
      defaultValue={new Date(2026, 4, 10)}
      validRange={[new Date(2026, 4, 1), new Date(2026, 4, 20)]}
    />
  );
}`},{prop:`firstDayOfWeek`,Demo:y,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Calendar } from 'atelier-ui/calendar';

export default function FirstDayOfWeekExample() {
  const choices = [0, 1] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="firstDayOfWeek"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Calendar firstDayOfWeek={choices[choice]} />
    </>
  );
}`},{prop:`weekdayLabels`,Demo:b,code:`import { Calendar } from 'atelier-ui/calendar';

export default function WeekdayLabelsExample() {
  return <Calendar weekdayLabels={['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']} />;
}`},{prop:`showToday`,Demo:x,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Calendar } from 'atelier-ui/calendar';

export default function ShowTodayExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showToday
      </Checkbox>
      <Calendar showToday={enabled} />
    </>
  );
}`},{prop:`headerRender`,Demo:S,code:`import { Button } from 'atelier-ui/button';
import { Calendar } from 'atelier-ui/calendar';

export default function HeaderRenderExample() {
  return (
    <Calendar
      headerRender={({ value, onChange }) => (
        <Button onClick={() => onChange(new Date(value.getFullYear(), value.getMonth() + 1, 1))}>
          {value.toLocaleDateString()} →
        </Button>
      )}
    />
  );
}`},{prop:`selectedDates`,Demo:C,code:`import { Calendar } from 'atelier-ui/calendar';

export default function SelectedDatesExample() {
  return <Calendar defaultValue={new Date(2026, 11, 1)} selectedDates={[new Date(2026, 11, 2), new Date(2026, 11, 7)]} fullscreen={false} />;
}`}];export{w as default};