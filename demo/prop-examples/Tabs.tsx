import { Select } from '../../src/entries/select';
import { useState } from 'react';
import { Tabs } from '../../src/entries/tabs';

const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];

export function ItemsExample() {
  return (
    <Tabs
      items={[...items, { key: 'archive', label: 'Archive', children: 'Archived projects', disabled: true }]}
    />
  );
}

export function ActiveKeyExample() {
  const [value, setValue] = useState('members');
  return <Tabs items={items} onChange={setValue} activeKey={value} />;
}

export function DefaultActiveKeyExample() {
  return <Tabs items={items} defaultActiveKey="members" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tabs items={items} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OrientationExample() {
  const choices = ["vertical", "horizontal"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="orientation" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <Tabs orientation={choices[index]} items={items} />
  </>;
}
