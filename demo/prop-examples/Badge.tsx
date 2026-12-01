import { useState } from 'react';
import { Badge } from '../../src/entries/badge';

export function CountExample() {
  return <Badge count={7}>Inbox</Badge>;
}

export function DotExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} /> dot
      </label>
      <Badge count={8} dot={enabled}>
        Inbox
      </Badge>
    </>
  );
}

export function OverflowCountExample() {
  return (
    <Badge count={18} overflowCount={9}>
      Inbox
    </Badge>
  );
}

export function ShowZeroExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showZero
      </label>
      <Badge count={0} showZero={enabled}>
        Inbox
      </Badge>
    </>
  );
}

export function StatusExample() {
  const choices = ['processing', 'error', 'warning', 'success', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Badge count={8} status={choices[choice]}>
        Inbox
      </Badge>
    </>
  );
}

export function TextExample() {
  return (
    <Badge count={8} status="processing" text="In review">
      Inbox
    </Badge>
  );
}

export function ChildrenExample() {
  return (
    <Badge count={8}>
      <strong>Aurora Studio</strong>
    </Badge>
  );
}
