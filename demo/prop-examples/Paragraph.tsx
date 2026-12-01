import { useState } from 'react';
import { Paragraph } from '../../src/entries/typography';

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
      <Paragraph type={choices[choice]}>Aurora Studio</Paragraph>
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
      <Paragraph strong={enabled}>Aurora Studio</Paragraph>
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
      <Paragraph italic={enabled}>Aurora Studio</Paragraph>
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
      <Paragraph underline={enabled}>Aurora Studio</Paragraph>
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
      <Paragraph delete={enabled}>Aurora Studio</Paragraph>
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
      <Paragraph code={enabled}>Aurora Studio</Paragraph>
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
      <Paragraph mark={enabled}>Aurora Studio</Paragraph>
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
      <Paragraph keyboard={enabled}>Aurora Studio</Paragraph>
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
      <Paragraph disabled={enabled}>Aurora Studio</Paragraph>
    </>
  );
}

export function CopyableExample() {
  return <Paragraph copyable>Aurora Studio</Paragraph>;
}

export function EditableExample() {
  return <Paragraph editable>Aurora Studio</Paragraph>;
}

export function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Paragraph ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Paragraph>
    </div>
  );
}

export function ChildrenExample() {
  return (
    <Paragraph>
      <strong>Aurora Studio</strong>
    </Paragraph>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Paragraph className="studio-accent">Aurora Studio</Paragraph>
    </>
  );
}

export function StyleExample() {
  return <Paragraph style={{ color: 'rebeccapurple' }}>Aurora Studio</Paragraph>;
}
