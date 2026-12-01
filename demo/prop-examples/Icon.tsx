import { useState } from 'react';
import { Icon } from '../../src/entries/icon';

export function NameExample() {
  const choices = ['check', 'search', 'plus', 'close', 'arrow-right', 'info', 'more'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        name{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
