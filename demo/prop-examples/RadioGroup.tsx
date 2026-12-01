import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { RadioGroup } from '../../src/entries/radio';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export function OptionsExample() {
  return <RadioGroup options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}

export function ValueExample() {
  const [value, setValue] = useState('orion');
  return <RadioGroup options={options} onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <RadioGroup options={options} defaultValue="orion" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <RadioGroup options={options} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function NameExample() {
  return <RadioGroup options={options} name="studio" />;
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <RadioGroup options={options} disabled={enabled} />
    </>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <RadioGroup options={options} className="studio-accent" />
    </>
  );
}
