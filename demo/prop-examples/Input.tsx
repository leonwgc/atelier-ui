import { useState } from 'react';
import { Input } from '../../src/entries/input';

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Input label="Project" size={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <Input label="Workspace" />;
}

export function HintExample() {
  return <Input label="Project" hint="Use a short name" />;
}

export function ErrorExample() {
  return <Input label="Project" error="A project name is required" />;
}

export function PrefixExample() {
  return <Input label="Project" prefix="@" />;
}

export function SuffixExample() {
  return <Input label="Project" suffix="USD" />;
}

export function ClearableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        clearable
      </label>
      <Input label="Project" defaultValue="Aurora" clearable={enabled} />
    </>
  );
}

export function ValueExample() {
  const [value, setValue] = useState('Aurora');
  return <Input label="Project" onChange={(event) => setValue(event.target.value)} value={value} />;
}

export function DefaultValueExample() {
  return <Input label="Project" defaultValue="Aurora" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Input label="Project" onChange={(event) => setResult(event.target.value)} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function PlaceholderExample() {
  return <Input label="Project" placeholder="Aurora Studio" />;
}

export function DisabledExample() {
  return <Input label="Project" disabled />;
}

export function ReadOnlyExample() {
  return <Input label="Project" readOnly />;
}

export function MaxLengthExample() {
  return <Input label="Project" maxLength={8} />;
}

export function TypeExample() {
  return <Input label="Project" type="password" />;
}
