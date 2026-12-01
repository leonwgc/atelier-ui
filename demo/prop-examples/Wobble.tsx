import { useState } from 'react';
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
      <button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </button>
      <Wobble active={playing}>Aurora Studio</Wobble>
    </>
  );
}

export function DurationExample() {
  return <Wobble duration={900}>Aurora Studio</Wobble>;
}
