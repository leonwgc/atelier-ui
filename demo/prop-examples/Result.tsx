import { useState } from 'react';
import { Result } from '../../src/entries/result';

export function StatusExample() {
  const choices = ['success', 'error', 'warning', 'info', '404', '500'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Result title="Published" status={choices[choice]} />
    </>
  );
}

export function TitleExample() {
  return <Result title="Project settings" />;
}

export function SubTitleExample() {
  return <Result title="Published" subTitle="Your changes are live" />;
}

export function ExtraExample() {
  return <Result title="Published" extra={<button type="button">Details</button>} />;
}
