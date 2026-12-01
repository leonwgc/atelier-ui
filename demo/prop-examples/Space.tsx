import { useState } from 'react';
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
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        wrap
      </label>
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
