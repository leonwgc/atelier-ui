import { Breadcrumb } from '../../src/entries/breadcrumb';

const items = [{ title: 'Studio' }, { title: 'Projects' }, { title: 'Aurora' }];

export function ItemsExample() {
  return <Breadcrumb items={items.slice(0, 2).reverse()} />;
}

export function SeparatorExample() {
  return <Breadcrumb items={items} separator="→" />;
}
