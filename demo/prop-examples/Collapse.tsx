import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { Collapse } from '../../src/entries/collapse';

const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];

export function ItemsExample() {
  return (
    <Collapse
      items={[...items, { key: 'archive', title: 'Archive', children: 'Archived projects', disabled: true }]}
    />
  );
}

export function AccordionExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        accordion
      </Checkbox>
      <Collapse items={items} accordion={enabled} />
    </>
  );
}

export function ActiveKeyExample() {
  const [value, setValue] = useState<string | string[]>('members');
  return <Collapse items={items} onChange={setValue} activeKey={value} />;
}

export function DefaultActiveKeyExample() {
  return <Collapse items={items} defaultActiveKey="members" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Collapse items={items} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
