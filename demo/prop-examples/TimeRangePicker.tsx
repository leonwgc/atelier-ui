import { useState } from 'react';
import { TimePicker, type TimeRange } from '../../src/entries/time-picker';

const { RangePicker } = TimePicker;

export function ValueExample() {
  const [range, setRange] = useState<TimeRange>(['09:00', '10:00']);
  return <RangePicker value={range} onChange={setRange} />;
}

export function OnChangeExample() {
  const [range, setRange] = useState<TimeRange>([null, null]);
  return <>
    <RangePicker onChange={setRange} />
    <output aria-live="polite">{range.join(' → ')}</output>
  </>;
}

export function DefaultValueExample() {
  return <RangePicker defaultValue={['09:00', '10:00']} />;
}

export function FormatExample() {
  return <RangePicker format="HH:mm:ss" />;
}

export function MinTimeExample() {
  return <RangePicker minTime="09:00" />;
}

export function MaxTimeExample() {
  return <RangePicker maxTime="18:00" />;
}

export function LabelsExample() {
  return <RangePicker labels={['Office opens', 'Office closes']} />;
}

export function DisabledExample() {
  return <RangePicker disabled defaultValue={['09:00', '18:00']} />;
}
