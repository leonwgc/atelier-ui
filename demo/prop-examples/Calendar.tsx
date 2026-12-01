import { useState } from 'react';
import { Calendar, type CalendarMode } from '../../src/entries/calendar';

export function ValueExample() {
  const [value, setValue] = useState(new Date(2026, 4, 12));
  return <Calendar onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <Calendar defaultValue={new Date(2026, 4, 12)} />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnPanelChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onPanelChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Calendar onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ModeExample() {
  const [value, setValue] = useState<CalendarMode>('year');
  return <Calendar onPanelChange={(_date, mode) => setValue(mode)} mode={value} />;
}

export function DefaultModeExample() {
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
}

export function FullscreenExample() {
  return <Calendar fullscreen={false} />;
}

export function CellRenderExample() {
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
}

export function DisabledDateExample() {
  return <Calendar disabledDate={(date) => date.getDay() === 0} />;
}

export function ValidRangeExample() {
  return (
    <Calendar
      defaultValue={new Date(2026, 4, 10)}
      validRange={[new Date(2026, 4, 1), new Date(2026, 4, 20)]}
    />
  );
}

export function FirstDayOfWeekExample() {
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
}

export function WeekdayLabelsExample() {
  return <Calendar weekdayLabels={['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']} />;
}

export function ShowTodayExample() {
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
}

export function HeaderRenderExample() {
  return (
    <Calendar
      headerRender={({ value, onChange }) => (
        <button onClick={() => onChange(new Date(value.getFullYear(), value.getMonth() + 1, 1))}>
          {value.toLocaleDateString()} →
        </button>
      )}
    />
  );
}
