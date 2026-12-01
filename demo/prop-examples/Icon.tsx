import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Icon } from '../../src/entries/icon';

export function NameExample() {
  const choices = ['check', 'search', 'plus', 'close', 'arrow-right', 'info', 'more', 'edit', 'copy', 'trash', 'home', 'folder', 'users', 'settings', 'chat', 'help'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="name"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Icon name={choices[choice]} />
    </>
  );
}

export function SizeExample() {
  return <Icon name="search" size={32} />;
}

export function TitleExample() {
  return <Icon name="search" title="Project settings" />;
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Icon name="search" className="studio-accent" />
    </>
  );
}

export function ChildrenExample() {
  return <Icon title="Activity" size={28}><path d="M2 12h5l3-8 4 16 3-8h5" /></Icon>;
}
