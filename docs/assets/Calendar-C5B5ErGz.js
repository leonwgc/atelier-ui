import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{B as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(new Date(2026,4,12));return(0,i.jsx)(n,{onChange:t,value:e})}function o(){return(0,i.jsx)(n,{defaultValue:new Date(2026,4,12)})}function s(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function c(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{onPanelChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{onSelect:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,r.useState)(`year`);return(0,i.jsx)(n,{onPanelChange:(e,n)=>t(n),mode:e})}function d(){let e=[`year`,`month`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`defaultMode`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{defaultMode:e[t]})]})}function f(){return(0,i.jsx)(n,{fullscreen:!1})}function p(){return(0,i.jsx)(n,{cellRender:(e,t)=>(0,i.jsxs)(`span`,{children:[e.getDate(),t.today&&` ★`]})})}function m(){return(0,i.jsx)(n,{disabledDate:e=>e.getDay()===0})}function h(){return(0,i.jsx)(n,{defaultValue:new Date(2026,4,10),validRange:[new Date(2026,4,1),new Date(2026,4,20)]})}function g(){let e=[0,1],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`firstDayOfWeek`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{firstDayOfWeek:e[t]})]})}function _(){return(0,i.jsx)(n,{weekdayLabels:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`]})}function v(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`showToday`]}),(0,i.jsx)(n,{showToday:e})]})}function y(){return(0,i.jsx)(n,{headerRender:({value:e,onChange:t})=>(0,i.jsxs)(`button`,{onClick:()=>t(new Date(e.getFullYear(),e.getMonth()+1,1)),children:[e.toLocaleDateString(),` →`]})})}var b=[{prop:`value`,Demo:a,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function ValueExample() {
  const [value, setValue] = useState(new Date(2026, 4, 12));
  return <Calendar onChange={setValue} value={value} />;
}`},{prop:`defaultValue`,Demo:o,code:`import { Calendar } from 'atelier-ui/calendar';

export default function DefaultValueExample() {
  return <Calendar defaultValue={new Date(2026, 4, 12)} />;
}`},{prop:`onChange`,Demo:s,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onPanelChange`,Demo:c,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function OnPanelChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onPanelChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`onSelect`,Demo:l,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`mode`,Demo:u,code:`import { useState } from 'react';
import { Calendar, type CalendarMode } from 'atelier-ui/calendar';

export default function ModeExample() {
  const [value, setValue] = useState<CalendarMode>('year');
  return <Calendar onPanelChange={(_date, mode) => setValue(mode)} mode={value} />;
}`},{prop:`defaultMode`,Demo:d,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function DefaultModeExample() {
  const choices = ['year', 'month'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        defaultMode{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Calendar defaultMode={choices[choice]} />
    </>
  );
}`},{prop:`fullscreen`,Demo:f,code:`import { Calendar } from 'atelier-ui/calendar';

export default function FullscreenExample() {
  return <Calendar fullscreen={false} />;
}`},{prop:`cellRender`,Demo:p,code:`import { Calendar } from 'atelier-ui/calendar';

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
}`},{prop:`disabledDate`,Demo:m,code:`import { Calendar } from 'atelier-ui/calendar';

export default function DisabledDateExample() {
  return <Calendar disabledDate={(date) => date.getDay() === 0} />;
}`},{prop:`validRange`,Demo:h,code:`import { Calendar } from 'atelier-ui/calendar';

export default function ValidRangeExample() {
  return (
    <Calendar
      defaultValue={new Date(2026, 4, 10)}
      validRange={[new Date(2026, 4, 1), new Date(2026, 4, 20)]}
    />
  );
}`},{prop:`firstDayOfWeek`,Demo:g,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function FirstDayOfWeekExample() {
  const choices = [0, 1] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        firstDayOfWeek{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Calendar firstDayOfWeek={choices[choice]} />
    </>
  );
}`},{prop:`weekdayLabels`,Demo:_,code:`import { Calendar } from 'atelier-ui/calendar';

export default function WeekdayLabelsExample() {
  return <Calendar weekdayLabels={['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']} />;
}`},{prop:`showToday`,Demo:v,code:`import { useState } from 'react';
import { Calendar } from 'atelier-ui/calendar';

export default function ShowTodayExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showToday
      </label>
      <Calendar showToday={enabled} />
    </>
  );
}`},{prop:`headerRender`,Demo:y,code:`import { Calendar } from 'atelier-ui/calendar';

export default function HeaderRenderExample() {
  return (
    <Calendar
      headerRender={({ value, onChange }) => (
        <button onClick={() => onChange(new Date(value.getFullYear(), value.getMonth() + 1, 1))}>
          {value.toLocaleDateString()} →
        </button>
      )}
    />
  );
}`}];export{b as default};