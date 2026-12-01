import { useState } from 'react';
import { Divider } from '../../src/entries/divider';

export function OrientationExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        orientation{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        dashed
      </label>
      <Divider dashed={enabled}>Studio</Divider>
    </>
  );
}

export function PlainExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        plain
      </label>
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
