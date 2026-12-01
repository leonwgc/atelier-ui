import { useState } from 'react';
import { Spin } from '../../src/entries/spin';

export function SpinningExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        spinning
      </label>
      <Spin spinning={enabled}>Aurora Studio</Spin>
    </>
  );
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
