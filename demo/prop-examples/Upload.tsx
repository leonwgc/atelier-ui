import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { Upload } from '../../src/entries/upload';

export function AcceptExample() {
  return <Upload accept=".png,.jpg" />;
}

export function MultipleExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        multiple
      </Checkbox>
      <Upload multiple={enabled} />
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
      <Upload disabled={enabled} />
    </>
  );
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Upload onChange={(files) => setResult(files.map((file) => file.name).join(', '))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
