import { useState } from 'react';
import { Title } from '../../src/entries/typography';

export function LevelExample() {
  const choices = [3, 1, 2, 4, 5] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        level{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Title level={choices[choice]}>Aurora Studio</Title>
    </>
  );
}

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
      <Title type={choices[choice]}>Aurora Studio</Title>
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
      <Title strong={enabled}>Aurora Studio</Title>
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
      <Title italic={enabled}>Aurora Studio</Title>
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
      <Title underline={enabled}>Aurora Studio</Title>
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
      <Title delete={enabled}>Aurora Studio</Title>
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
      <Title code={enabled}>Aurora Studio</Title>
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
      <Title mark={enabled}>Aurora Studio</Title>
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
      <Title keyboard={enabled}>Aurora Studio</Title>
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
      <Title disabled={enabled}>Aurora Studio</Title>
    </>
  );
}

export function CopyableExample() {
  return <Title copyable>Aurora Studio</Title>;
}

export function EditableExample() {
  return <Title editable>Aurora Studio</Title>;
}

export function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Title ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Title>
    </div>
  );
}

export function ChildrenExample() {
  return (
    <Title>
      <strong>Aurora Studio</strong>
    </Title>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Title className="studio-accent">Aurora Studio</Title>
    </>
  );
}

export function StyleExample() {
  return <Title style={{ color: 'rebeccapurple' }}>Aurora Studio</Title>;
}
