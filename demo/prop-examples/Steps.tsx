import { useState } from 'react';
import { Steps } from '../../src/entries/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export function ItemsExample() {
  return <Steps items={items.slice(0, 2).reverse()} />;
}

export function CurrentExample() {
  const [value, setValue] = useState(1);
  return (
    <>
      <button type="button" onClick={() => setValue(0)}>
        Reset
      </button>
      <Steps items={items} onChange={setValue} current={value} />
    </>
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
      <Steps items={items} direction={choices[choice]} />
    </>
  );
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Steps items={items} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
