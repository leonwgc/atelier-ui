import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Checkbox } from '../../src/entries/checkbox';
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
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

export function NameExample() {
  const [submitted, setSubmitted] = useState('');
  return <form onSubmit={event => {
    event.preventDefault();
    setSubmitted(new FormData(event.currentTarget).getAll('projects').join(', '));
  }}>
    <CheckboxGroup name="projects" options={options} defaultValue={['aurora']} />
    <Button type="submit">Read selected projects</Button>
    <output aria-live="polite">{submitted}</output>
  </form>;
}
