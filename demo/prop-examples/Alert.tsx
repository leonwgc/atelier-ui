import { useState } from 'react';
import { Alert } from '../../src/entries/alert';

export function VariantExample() {
  const choices = ['warning', 'error', 'info', 'success'] as const;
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
      <Alert variant={choices[choice]}>Aurora Studio</Alert>
    </>
  );
}

export function TitleExample() {
  return <Alert title="Project settings">Aurora Studio</Alert>;
}

export function ClosableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closable
      </label>
      <Alert closable={enabled}>Aurora Studio</Alert>
    </>
  );
}

export function OnCloseExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Alert closable onClose={() => setResult('onClose')}>
        Aurora Studio
      </Alert>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Alert>
      <strong>Aurora Studio</strong>
    </Alert>
  );
}
