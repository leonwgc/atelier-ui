import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Divider } from '../../src/entries/divider';

export function OrientationExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="orientation"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <div>
        Aurora <Divider orientation={choices[choice]}>Studio</Divider> Orion
      </div>
    </>
  );
}

export function DashedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        dashed
      </Checkbox>
      <Divider dashed={enabled}>Studio</Divider>
    </>
  );
}

export function PlainExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        plain
      </Checkbox>
      <Divider plain={enabled}>Studio</Divider>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Divider>
      <strong>Aurora Studio</strong>
    </Divider>
  );
}
