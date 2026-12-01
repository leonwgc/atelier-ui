import { Select } from '../../src/entries/select';
import { useState } from 'react';
import { DatePicker } from '../../src/entries/date-picker';

export function LabelExample() {
  return <DatePicker label="Workspace" />;
}

export function HintExample() {
  return <DatePicker label="Project" hint="Use a short name" />;
}

export function ErrorExample() {
  return <DatePicker label="Project" error="A project name is required" />;
}

export function ValueExample() {
  const [value, setValue] = useState('2026-05-12');
  return <DatePicker label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}

export function DefaultValueExample() {
  return <DatePicker label="Project" defaultValue="2026-05-12" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <DatePicker label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MinExample() {
  return <DatePicker label="Project" min="2026-01-01" />;
}

export function MaxExample() {
  return <DatePicker label="Project" max="2026-12-31" />;
}

export function DisabledExample() {
  return <DatePicker label="Project" disabled />;
}

export function PickerExample() {
  const choices = ["month", "date", "week", "datetime-local"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="picker" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <DatePicker key={choices[index]} label="Release date" picker={choices[index]} />
  </>;
}
