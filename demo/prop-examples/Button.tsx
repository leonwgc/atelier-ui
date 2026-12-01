import { useState } from 'react';
import { Button } from '../../src/entries/button';

export function VariantExample() {
  const choices = ['primary', 'secondary', 'tertiary', 'danger', 'ghost'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        variant{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Button variant={choices[choice]}>Aurora Studio</Button>
    </>
  );
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Button size={choices[choice]}>Aurora Studio</Button>
    </>
  );
}

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        fullWidth
      </label>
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
