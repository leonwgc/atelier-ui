import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { FlipIn } from '../../src/entries/flip-in';

export function ChildrenExample() {
  return (
    <FlipIn>
      <strong>Aurora Studio</strong>
    </FlipIn>
  );
}

export function DirectionExample() {
  const choices = ['x', 'y'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FlipIn direction={choices[choice]}>Aurora Studio</FlipIn>
    </>
  );
}

export function DelayExample() {
  return <FlipIn delay={700}>Aurora Studio</FlipIn>;
}

export function DurationExample() {
  return <FlipIn duration={900}>Aurora Studio</FlipIn>;
}
