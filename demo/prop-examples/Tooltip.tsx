import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Tooltip } from '../../src/entries/tooltip';

export function TitleExample() {
  return (
    <Tooltip title="Project settings">
      <Button type="button">Studio</Button>
    </Tooltip>
  );
}

export function PlacementExample() {
  const choices = ['top', 'bottom', 'left', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Tooltip title="Aurora Studio" placement={choices[choice]}>
        <Button type="button">Studio</Button>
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
