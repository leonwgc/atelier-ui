import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Button } from '../../src/entries/button';

export function VariantExample() {
  const choices = ['primary', 'secondary', 'tertiary', 'danger', 'ghost'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="variant"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Button variant={choices[choice]}>Aurora Studio</Button>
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
      <Button size={choices[choice]}>Aurora Studio</Button>
    </>
  );
}

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <Button loading={enabled}>Aurora Studio</Button>
    </>
  );
}

export function IconExample() {
  return <Button icon={<span aria-hidden="true">↗</span>}>Aurora Studio</Button>;
}

export function FullWidthExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        fullWidth
      </Checkbox>
      <Button fullWidth={enabled}>Aurora Studio</Button>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Button>
      <strong>Aurora Studio</strong>
    </Button>
  );
}

export function DisabledExample() {
  return <Button disabled>Aurora Studio</Button>;
}

export function OnClickExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Button onClick={() => setResult('onClick')}>Aurora Studio</Button>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
