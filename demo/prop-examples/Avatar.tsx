import { useState } from 'react';
import { Select } from '../../src/entries/select';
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
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Avatar name="Luna Chen" size={choices[choice]} />
    </>
  );
}

export function ShapeExample() {
  const choices = ["square", "circle"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="shape" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <Avatar name="Aurora" size="lg" shape={choices[index]} />
  </>;
}
