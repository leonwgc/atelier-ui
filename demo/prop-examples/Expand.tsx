import { useState } from 'react';
import { Expand } from '../../src/entries/expand';

export function ChildrenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <Expand open={shown}>
        <strong>Aurora Studio</strong>
      </Expand>
    </>
  );
}

export function OpenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <Expand open={shown}>Aurora Studio</Expand>
    </>
  );
}

export function DurationExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <Expand open={shown} duration={900}>
        Aurora Studio
      </Expand>
    </>
  );
}
