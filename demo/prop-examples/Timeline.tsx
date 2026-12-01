import { Timeline } from '../../src/entries/timeline';

const items = [
  { key: 'draft', content: 'Draft', label: '09:00' },
  { key: 'review', content: 'Review', label: '10:30' },
];

export function ItemsExample() {
  return <Timeline items={items.slice(0, 2).reverse()} />;
}

export function PendingExample() {
  return <Timeline items={items} pending="Review" />;
}
