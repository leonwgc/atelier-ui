import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Wobble } from '../../src/entries/wobble';

export function ChildrenExample() {
  return (
    <Wobble>
      <strong>Aurora Studio</strong>
    </Wobble>
  );
}

export function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </Button>
      <Wobble active={playing}>Aurora Studio</Wobble>
    </>
  );
}

export function DurationExample() {
  return <Wobble duration={900}>Aurora Studio</Wobble>;
}
