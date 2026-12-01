import { useState } from 'react';
import { Link } from '../../src/entries/typography';

export function TypeExample() {
  const choices = ['success', 'secondary', 'danger', 'warning'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        type{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Link href="https://example.com/" type={choices[choice]}>
        Aurora Studio
      </Link>
    </>
  );
}

export function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        strong
      </label>
      <Link href="https://example.com/" strong={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}

export function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        italic
      </label>
      <Link href="https://example.com/" italic={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}

export function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        underline
      </label>
      <Link href="https://example.com/" underline={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}

export function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        delete
      </label>
      <Link href="https://example.com/" delete={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}

export function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        code
      </label>
      <Link href="https://example.com/" code={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}

export function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        mark
      </label>
      <Link href="https://example.com/" mark={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}

export function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        keyboard
      </label>
      <Link href="https://example.com/" keyboard={enabled}>
        Aurora Studio
      </Link>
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
      <Link href="https://example.com/" disabled={enabled}>
        Aurora Studio
      </Link>
    </>
  );
}

export function CopyableExample() {
  return (
    <Link href="https://example.com/" copyable>
      Aurora Studio
    </Link>
  );
}

export function EditableExample() {
  return (
    <Link href="https://example.com/" editable>
      Aurora Studio
    </Link>
  );
}

export function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Link href="https://example.com/" ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Link>
    </div>
  );
}

export function ChildrenExample() {
  return (
    <Link href="https://example.com/">
      <strong>Aurora Studio</strong>
    </Link>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Link href="https://example.com/" className="studio-accent">
        Aurora Studio
      </Link>
    </>
  );
}

export function StyleExample() {
  return (
    <Link href="https://example.com/" style={{ color: 'rebeccapurple' }}>
      Aurora Studio
    </Link>
  );
}

export function HrefExample() {
  return <Link href="https://example.com/">Aurora Studio</Link>;
}

export function TargetExample() {
  return (
    <Link href="https://example.com/" target="_blank">
      Aurora Studio
    </Link>
  );
}
