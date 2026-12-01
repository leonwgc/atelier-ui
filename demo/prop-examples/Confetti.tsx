import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Confetti } from '../../src/entries/confetti';

export function ChildrenExample() {
  return (
    <Confetti>
      <strong>Aurora Studio</strong>
    </Confetti>
  );
}

export function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </Button>
      <Confetti active={playing}>★</Confetti>
    </>
  );
}

export function CountExample() {
  return <Confetti count={64}>★</Confetti>;
}

export function DurationExample() {
  return <Confetti duration={900}>★</Confetti>;
}

export function ColorsExample() {
  return <Confetti colors={['#685cf6', '#27816a']}>★</Confetti>;
}
