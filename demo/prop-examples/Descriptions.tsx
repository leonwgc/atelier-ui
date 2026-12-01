import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { Descriptions } from '../../src/entries/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export function TitleExample() {
  return <Descriptions items={items} title="Project settings" />;
}

export function ItemsExample() {
  return <Descriptions items={items.slice(0, 2).reverse()} />;
}

export function ColumnExample() {
  return <Descriptions items={items} column={1} />;
}

export function BorderedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        bordered
      </Checkbox>
      <Descriptions items={items} bordered={enabled} />
    </>
  );
}
