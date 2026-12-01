import { useState } from 'react';
import { Typography } from '../../src/entries/typography';

export function AsExample() {
  const choices = ['section', 'article', 'div'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        as{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
