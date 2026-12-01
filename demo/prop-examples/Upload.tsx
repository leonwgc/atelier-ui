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

export function MaxCountExample() {
  return <Upload multiple maxCount={2} aria-label="Choose up to two attachments" />;
}

export function CustomRequestExample() {
  const [fail, setFail] = useState(false);
  return <>
    <Checkbox checked={fail} onChange={event => setFail(event.target.checked)}>Simulate a failed upload</Checkbox>
    <Upload multiple customRequest={async ({ signal, onProgress }) => {
      // Simulate the transport locally. A real adapter can pass the signal to fetch.
      for (const percent of [25, 50, 75, 100]) {
        await new Promise(resolve => setTimeout(resolve, 180));
        signal.throwIfAborted();
        if (fail) throw new Error('Simulated upload failure');
        onProgress(percent);
      }
    }} />
  </>;
}

export function DirectoryExample() {
  return <Upload directory aria-label="Select a project folder" />;
}

export function PastableExample() {
  return <Upload multiple pastable aria-label="Focus the choose button, then paste files" />;
}

export function ListTypeExample() {
  return <Upload multiple listType="picture" accept="image/*" />;
}
