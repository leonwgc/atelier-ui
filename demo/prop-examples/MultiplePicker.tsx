import { useState } from 'react';
import { DatePicker } from '../../src/entries/date-picker';

const { MultiplePicker } = DatePicker;

export function ValueExample() {
  const [dates, setDates] = useState(['2026-12-01']);
  return <MultiplePicker value={dates} onChange={setDates} />;
}

export function OnChangeExample() {
  const [dates, setDates] = useState<string[]>([]);
  return <>
    <MultiplePicker onChange={setDates} />
    <output aria-live="polite">{dates.join(', ') || '—'}</output>
  </>;
}

export function DefaultValueExample() {
  return <MultiplePicker defaultValue={['2026-12-01', '2026-12-05']} />;
}

export function LabelExample() {
  return <MultiplePicker label="Workshop dates" />;
}

export function DisabledExample() {
  return <MultiplePicker disabled />;
}

export function CellRenderExample() {
  return <MultiplePicker cellRender={date => date.getDate() === 1 ? <strong>★</strong> : null} />;
}

export function DisabledDateExample() {
  return <MultiplePicker disabledDate={date => date.getDay() === 0 || date.getDay() === 6} />;
}
