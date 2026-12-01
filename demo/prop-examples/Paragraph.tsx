import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Typography } from '../../src/entries/typography';

const { Paragraph } = Typography;

export function TypeExample() {
  const choices = ['success', 'secondary', 'danger', 'warning'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Paragraph type={choices[choice]}>Aurora Studio</Paragraph>
    </>
  );
}

export function StrongExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        strong
      </Checkbox>
      <Paragraph strong={enabled}>Aurora Studio</Paragraph>
    </>
  );
}

export function ItalicExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        italic
      </Checkbox>
      <Paragraph italic={enabled}>Aurora Studio</Paragraph>
    </>
  );
}

export function UnderlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        underline
      </Checkbox>
      <Paragraph underline={enabled}>Aurora Studio</Paragraph>
    </>
  );
}

export function DeleteExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        delete
      </Checkbox>
      <Paragraph delete={enabled}>Aurora Studio</Paragraph>
    </>
  );
}

export function CodeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        code
      </Checkbox>
      <Paragraph code={enabled}>Aurora Studio</Paragraph>
    </>
  );
}

export function MarkExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mark
      </Checkbox>
      <Paragraph mark={enabled}>Aurora Studio</Paragraph>
    </>
  );
}

export function KeyboardExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        keyboard
      </Checkbox>
      <Paragraph keyboard={enabled}>Aurora Studio</Paragraph>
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
