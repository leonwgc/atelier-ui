import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Space } from '../../src/entries/space';

export function SizeExample() {
  return (
    <Space size={24}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Space>
  );
}

export function DirectionExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Space direction={choices[choice]}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Space>
    </>
  );
}

export function WrapExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        wrap
      </Checkbox>
      <div style={{ maxWidth: 100 }}>
        <Space wrap={enabled}>
          <span>Aurora</span>
          <span>Orion</span>
          <span>Vega</span>
        </Space>
      </div>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Space>
      <strong>Aurora Studio</strong>
    </Space>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Space className="studio-accent">
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Space>
    </>
  );
}

export function SeparatorExample() {
  return <Space separator="·"><span>Engineering</span><span>Design</span><span>Support</span></Space>;
}
