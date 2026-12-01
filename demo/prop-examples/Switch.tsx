import { Checkbox } from '../../src/entries/checkbox';
import { useState } from 'react';
import { Switch } from '../../src/entries/switch';

export function CheckedChildrenExample() {
  return <Switch aria-label="Studio" defaultChecked checkedChildren="ON" />;
}

export function UnCheckedChildrenExample() {
  return <Switch aria-label="Studio" unCheckedChildren="OFF" />;
}

export function CheckedExample() {
  const [value, setValue] = useState(true);
  return <Switch aria-label="Studio" onChange={(event) => setValue(event.target.checked)} checked={value} />;
}

export function DefaultCheckedExample() {
  return <Switch aria-label="Studio" defaultChecked />;
}

export function DisabledExample() {
  return <Switch aria-label="Studio" disabled />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Switch aria-label="Studio" onChange={(event) => setResult(String(event.target.checked))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return <>
    <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>Saving preferences</Checkbox>
    <Switch aria-label="Product updates" defaultChecked loading={enabled} />
  </>;
}
