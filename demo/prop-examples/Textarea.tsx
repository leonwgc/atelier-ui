import { useState } from 'react';
import { Textarea } from '../../src/entries/textarea';

export function LabelExample() {
  return <Textarea label="Workspace" />;
}

export function HintExample() {
  return <Textarea label="Project" hint="Use a short name" />;
}

export function ErrorExample() {
  return <Textarea label="Project" error="A project name is required" />;
}

export function ValueExample() {
  const [value, setValue] = useState('Aurora');
  return <Textarea label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}

export function DefaultValueExample() {
  return <Textarea label="Project" defaultValue="Aurora" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Textarea label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function PlaceholderExample() {
  return <Textarea label="Project" placeholder="Aurora Studio" />;
}

export function RowsExample() {
  return <Textarea label="Project" rows={4} />;
}

export function DisabledExample() {
  return <Textarea label="Project" disabled />;
}

export function MaxLengthExample() {
  return <Textarea label="Project" maxLength={8} />;
}

export function AutoSizeExample() {
  return <Textarea label="Release notes" autoSize={{ minRows: 2, maxRows: 5 }} placeholder="Add one change per line" />;
}

export function ShowCountExample() {
  return <Textarea label="Project summary" showCount maxLength={80} />;
}
