import { useState } from 'react';
import { Tag } from '../../src/entries/tag';

export function VariantExample() {
  const choices = ['success', 'primary', 'danger', 'warning', 'neutral'] as const;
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
      <Tag variant={choices[choice]}>Aurora Studio</Tag>
    </>
  );
}

export function ClosableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closable
      </label>
      <Tag closable={enabled}>Aurora Studio</Tag>
    </>
  );
}

export function OnCloseExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tag closable onClose={() => setResult('onClose')}>
        Aurora Studio
      </Tag>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Tag>
      <strong>Review</strong>
    </Tag>
  );
}
