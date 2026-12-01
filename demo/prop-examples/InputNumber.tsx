import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { InputNumber } from '../../src/entries/input-number';

export function ValueExample() {
  const [value, setValue] = useState<number | null>(24);
  return <InputNumber label="Seats" onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <InputNumber defaultValue={24} label="Seats" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputNumber defaultValue={12} label="Seats" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MinExample() {
  return <InputNumber defaultValue={12} label="Seats" min={5} />;
}

export function MaxExample() {
  return <InputNumber defaultValue={12} label="Seats" max={50} />;
}

export function StepExample() {
  return <InputNumber defaultValue={12} label="Seats" step={5} />;
}

export function PrecisionExample() {
  return <InputNumber defaultValue={12} label="Seats" precision={2} />;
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
      <InputNumber defaultValue={12} label="Seats" size={choices[choice]} />
    </>
  );
}

export function StatusExample() {
  const choices = ['warning', 'error'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <InputNumber defaultValue={12} label="Seats" status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <InputNumber defaultValue={12} label="Workspace" />;
}

export function HintExample() {
  return <InputNumber defaultValue={12} label="Seats" hint="Use a short name" />;
}

export function ErrorExample() {
  return <InputNumber defaultValue={12} label="Seats" error="A project name is required" />;
}

export function PrefixExample() {
  return <InputNumber defaultValue={12} label="Seats" prefix="@" />;
}

export function SuffixExample() {
  return <InputNumber defaultValue={12} label="Seats" suffix="USD" />;
}

export function ControlsExample() {
  const choices = ['inline', 'stacked', false] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="controls"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <InputNumber defaultValue={12} label="Seats" controls={choices[choice]} />
    </>
  );
}

export function KeyboardExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        keyboard
      </Checkbox>
      <InputNumber defaultValue={12} label="Seats" keyboard={enabled} />
    </>
  );
}

export function FormatterExample() {
  return <InputNumber defaultValue={12} label="Seats" formatter={(value) => `$ ${value}`} />;
}

export function ParserExample() {
  return (
    <InputNumber defaultValue={12} label="Seats" parser={(text) => Number(text.replace(/[^0-9.]/g, ''))} />
  );
}

export function DisabledExample() {
  return <InputNumber defaultValue={12} label="Seats" disabled />;
}

export function PlaceholderExample() {
  return <InputNumber label="Seats" placeholder="Aurora Studio" />;
}
