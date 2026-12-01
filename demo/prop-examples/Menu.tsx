import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Menu } from '../../src/entries/menu';

const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];

export function ItemsExample() {
  return <Menu items={[...items, { key: 'closed', label: 'Archive', disabled: true }]} />;
}

export function ModeExample() {
  const choices = ['horizontal', 'vertical', 'inline'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="mode"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Menu items={items} mode={choices[choice]} />
    </>
  );
}

export function SelectedKeyExample() {
  const [value, setValue] = useState('orion');
  return <Menu items={items} onSelect={setValue} selectedKey={value} />;
}

export function DefaultSelectedKeyExample() {
  return <Menu items={items} defaultSelectedKey="orion" />;
}

export function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Menu items={items} onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OpenKeysExample() {
  const [value, setValue] = useState(['studio']);
  return <Menu items={items} onOpenChange={setValue} openKeys={value} />;
}

export function DefaultOpenKeysExample() {
  return <Menu items={items} defaultOpenKeys={['studio']} />;
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Menu items={items} onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function CollapsedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        collapsed
      </Checkbox>
      <Menu items={items} collapsed={enabled} />
    </>
  );
}

export function ThemeExample() {
  const choices = ['dark', 'light'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="theme"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Menu items={items} theme={choices[choice]} />
    </>
  );
}

export function InlineIndentExample() {
  return <Menu items={items} defaultOpenKeys={['studio']} inlineIndent={48} />;
}

export function SelectableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        selectable
      </Checkbox>
      <Menu items={items} selectable={enabled} />
    </>
  );
}

export function LabelExample() {
  return <Menu items={items} label="Workspace" />;
}
