import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Steps } from '../../src/entries/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export function ItemsExample() {
  return <Steps items={items.slice(0, 2).reverse()} />;
}

export function CurrentExample() {
  const [value, setValue] = useState(1);
  return (
    <>
      <Button type="button" onClick={() => setValue(0)}>
        Reset
      </Button>
      <Steps items={items} onChange={setValue} current={value} />
    </>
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
