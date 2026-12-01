import { Button } from '../../src/entries/button';
import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Alert } from '../../src/entries/alert';

export function VariantExample() {
  const choices = ['warning', 'error', 'info', 'success'] as const;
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closable
      </Checkbox>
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

export function ActionExample() {
  const [restored, setRestored] = useState(false);
  return <Alert variant={restored ? 'success' : 'warning'} title={restored ? 'Project restored' : 'Project archived'}
    action={!restored && <Button size="sm" onClick={() => setRestored(true)}>Undo</Button>} />;
}
