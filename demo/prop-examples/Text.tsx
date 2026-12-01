import { useState } from 'react';
import { Text } from '../../src/entries/typography';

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
      <Text type={choices[choice]}>Aurora Studio</Text>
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
      <Text strong={enabled}>Aurora Studio</Text>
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
      <Text italic={enabled}>Aurora Studio</Text>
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
      <Text underline={enabled}>Aurora Studio</Text>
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
      <Text delete={enabled}>Aurora Studio</Text>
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
      <Text code={enabled}>Aurora Studio</Text>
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
      <Text mark={enabled}>Aurora Studio</Text>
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
      <Text keyboard={enabled}>Aurora Studio</Text>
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
      <Text disabled={enabled}>Aurora Studio</Text>
    </>
  );
}

export function CopyableExample() {
  return <Text copyable>Aurora Studio</Text>;
}

export function EditableExample() {
  return <Text editable>Aurora Studio</Text>;
}

export function EllipsisExample() {
  return (
    <div style={{ maxWidth: 120 }}>
      <Text ellipsis={{ rows: 1, expandable: true }}>
        Aurora Studio · Design systems and component documentation
      </Text>
    </div>
  );
}

export function ChildrenExample() {
  return (
    <Text>
      <strong>Aurora Studio</strong>
    </Text>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Text className="studio-accent">Aurora Studio</Text>
    </>
  );
}

export function StyleExample() {
  return <Text style={{ color: 'rebeccapurple' }}>Aurora Studio</Text>;
}
