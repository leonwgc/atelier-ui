import { useState } from 'react';
import { Tooltip } from '../../src/entries/tooltip';

export function TitleExample() {
  return (
    <Tooltip title="Project settings">
      <button type="button">Studio</button>
    </Tooltip>
  );
}

export function PlacementExample() {
  const choices = ['top', 'bottom', 'left', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        placement{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Tooltip title="Aurora Studio" placement={choices[choice]}>
        <button type="button">Studio</button>
      </Tooltip>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Tooltip title="Aurora Studio">
      <strong>Aurora Studio</strong>
    </Tooltip>
  );
}
