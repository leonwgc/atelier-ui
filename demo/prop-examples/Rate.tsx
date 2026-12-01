import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Rate } from '../../src/entries/rate';

export function ValueExample() {
  const [value, setValue] = useState(4);
  return <Rate label="Rating" onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <Rate defaultValue={4} label="Rating" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Rate defaultValue={3} label="Rating" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnHoverChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Rate defaultValue={3} label="Rating" onHoverChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function CountExample() {
  return <Rate defaultValue={3} label="Rating" count={7} />;
}

export function AllowHalfExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowHalf
      </Checkbox>
      <Rate defaultValue={2.5} label="Rating" allowHalf={enabled} />
    </>
  );
}

export function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <Rate defaultValue={3} label="Rating" allowClear={enabled} />
    </>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Rate defaultValue={3} label="Rating" disabled={enabled} />
    </>
  );
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Rate defaultValue={3} label="Rating" size={choices[choice]} />
    </>
  );
}

export function CharacterExample() {
  return <Rate defaultValue={3} label="Rating" character="♥" />;
}

export function TooltipsExample() {
  return <Rate defaultValue={3} label="Rating" tooltips={['1', '2', '3', '4', '5']} />;
}

export function LabelExample() {
  return <Rate defaultValue={3} label="Workspace" />;
}
