import { Pulse } from '../../src/entries/pulse';

export function ChildrenExample() {
  return (
    <Pulse>
      <strong>Aurora Studio</strong>
    </Pulse>
  );
}

export function DurationExample() {
  return <Pulse duration={900}>Aurora Studio</Pulse>;
}
