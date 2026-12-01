import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Expand } from '../../src/entries/expand';

export function ChildrenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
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
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Expand open={shown}>Aurora Studio</Expand>
    </>
  );
}

export function DurationExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Expand open={shown} duration={900}>
        Aurora Studio
      </Expand>
    </>
  );
}
