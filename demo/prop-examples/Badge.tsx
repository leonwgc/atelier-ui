import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Badge } from '../../src/entries/badge';

export function CountExample() {
  return <Badge count={7}>Inbox</Badge>;
}

export function DotExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>dot</Checkbox>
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showZero
      </Checkbox>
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
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
