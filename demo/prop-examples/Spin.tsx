import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Spin } from '../../src/entries/spin';

export function SpinningExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        spinning
      </Checkbox>
      <Spin spinning={enabled}>Aurora Studio</Spin>
    </>
  );
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Spin size={choices[choice]}>Aurora Studio</Spin>
    </>
  );
}

export function TipExample() {
  return <Spin tip="Loading projects…">Aurora Studio</Spin>;
}

export function ChildrenExample() {
  return (
    <Spin>
      <p>Loading workspace…</p>
    </Spin>
  );
}
