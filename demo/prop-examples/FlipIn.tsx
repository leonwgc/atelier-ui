import { useState } from 'react';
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
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
