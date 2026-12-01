import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Tag } from '../../src/entries/tag';

export function VariantExample() {
  const choices = ['success', 'primary', 'danger', 'warning', 'neutral'] as const;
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
      <Tag variant={choices[choice]}>Aurora Studio</Tag>
    </>
  );
}

export function ClosableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closable
      </Checkbox>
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
