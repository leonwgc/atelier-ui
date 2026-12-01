import { useState } from 'react';
import { CheckboxGroup } from '../../src/entries/checkbox';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export function OptionsExample() {
  return <CheckboxGroup options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}

export function ValueExample() {
  const [value, setValue] = useState(['orion']);
  return <CheckboxGroup options={options} onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <CheckboxGroup options={options} defaultValue={['orion']} />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <CheckboxGroup options={options} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <CheckboxGroup options={options} disabled={enabled} />
    </>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <CheckboxGroup options={options} className="studio-accent" />
    </>
  );
}
