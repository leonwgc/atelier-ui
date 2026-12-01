import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Typography } from '../../src/entries/typography';

export function AsExample() {
  const choices = ['section', 'article', 'div'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="as"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Typography as={choices[choice]}>Aurora Studio</Typography>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Typography>
      <strong>Aurora Studio</strong>
    </Typography>
  );
}
