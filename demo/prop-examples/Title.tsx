import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Typography } from '../../src/entries/typography';

const { Title } = Typography;

export function LevelExample() {
  const choices = [3, 1, 2, 4, 5] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="level"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Title level={choices[choice]}>Aurora Studio</Title>
    </>
  );
}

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
      <Title type={choices[choice]}>Aurora Studio</Title>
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
      <Title strong={enabled}>Aurora Studio</Title>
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
      <Title italic={enabled}>Aurora Studio</Title>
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
      <Title underline={enabled}>Aurora Studio</Title>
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
      <Title delete={enabled}>Aurora Studio</Title>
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
      <Title code={enabled}>Aurora Studio</Title>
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
      <Title mark={enabled}>Aurora Studio</Title>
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
      <Title keyboard={enabled}>Aurora Studio</Title>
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
