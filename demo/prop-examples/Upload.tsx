import { useState } from 'react';
import { Upload } from '../../src/entries/upload';

export function AcceptExample() {
  return <Upload accept=".png,.jpg" />;
}

export function MultipleExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        multiple
      </label>
      <Upload multiple={enabled} />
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
