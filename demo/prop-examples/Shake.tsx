import { useState } from 'react';
import { Shake } from '../../src/entries/shake';

export function ChildrenExample() {
  return (
    <Shake>
      <strong>Aurora Studio</strong>
    </Shake>
  );
}

export function ActiveExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setPlaying((current) => !current)}>
        Play / stop
      </button>
      <Shake active={playing}>Aurora Studio</Shake>
    </>
  );
}

export function DurationExample() {
  return <Shake duration={900}>Aurora Studio</Shake>;
}
