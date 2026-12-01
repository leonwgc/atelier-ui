import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Segmented } from '../../src/entries/segmented';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export function OptionsExample() {
  return <Segmented options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}

export function ValueExample() {
  const [value, setValue] = useState('orion');
  return <Segmented options={options} onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <Segmented options={options} defaultValue="orion" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Segmented options={options} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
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
      <Segmented options={options} size={choices[choice]} />
    </>
  );
}

export function BlockExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        block
      </Checkbox>
      <Segmented options={options} block={enabled} />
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
      <Segmented options={options} disabled={enabled} />
    </>
  );
}

export function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        vertical
      </Checkbox>
      <Segmented options={options} vertical={enabled} />
    </>
  );
}

export function ShapeExample() {
  const choices = ['round', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="shape"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Segmented options={options} shape={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <Segmented options={options} label="Workspace" />;
}
