import { useState } from 'react';
import { Avatar } from '../../src/entries/avatar';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export function SrcExample() {
  return <Avatar name="Luna Chen" src={swatch} />;
}

export function AltExample() {
  return <Avatar name="Luna Chen" alt="Luna Chen" />;
}

export function NameExample() {
  return <Avatar name="Alex Rivera" />;
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Avatar name="Luna Chen" size={choices[choice]} />
    </>
  );
}
