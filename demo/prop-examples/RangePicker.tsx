import { useState } from 'react';
import { DatePicker, type DateRange } from '../../src/entries/date-picker';

const { RangePicker } = DatePicker;

export function ValueExample() {
  const [range, setRange] = useState<DateRange>(['2026-12-01', '2026-12-15']);
  return <RangePicker value={range} onChange={setRange} />;
}

export function OnChangeExample() {
  const [dates, setDates] = useState<DateRange>(['', '']);
  return <>
    <RangePicker onChange={setDates} />
    <output aria-live="polite">{dates.join(' → ')}</output>
  </>;
}

export function DefaultValueExample() {
  return <RangePicker defaultValue={['2026-12-01', '2026-12-15']} />;
}

export function MinExample() {
  return <RangePicker min="2026-12-01" />;
}

export function MaxExample() {
  return <RangePicker max="2026-12-31" />;
}

export function LabelsExample() {
  return <RangePicker labels={['Check-in', 'Check-out']} />;
}

export function DisabledExample() {
  return <RangePicker disabled defaultValue={['2026-12-01', '2026-12-15']} />;
}

export function PickerExample() {
  return <RangePicker picker="month" />;
}
