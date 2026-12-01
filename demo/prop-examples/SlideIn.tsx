import { useState } from 'react';
import { Select } from '../../src/entries/select';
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
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
