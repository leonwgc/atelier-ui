import { useState } from 'react';
import { SlideIn } from '../../src/entries/slide-in';

export function ChildrenExample() {
  return (
    <SlideIn>
      <strong>Aurora Studio</strong>
    </SlideIn>
  );
}

export function DirectionExample() {
  const choices = ['right', 'left', 'up', 'down'] as const;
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
      <SlideIn direction={choices[choice]}>Aurora Studio</SlideIn>
    </>
  );
}

export function DistanceExample() {
  return <SlideIn distance={60}>Aurora Studio</SlideIn>;
}

export function DelayExample() {
  return <SlideIn delay={700}>Aurora Studio</SlideIn>;
}

export function DurationExample() {
  return <SlideIn duration={900}>Aurora Studio</SlideIn>;
}
