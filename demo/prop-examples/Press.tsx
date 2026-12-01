import { Press } from '../../src/entries/press';

export function ChildrenExample() {
  return (
    <Press>
      <strong>Aurora Studio</strong>
    </Press>
  );
}

export function DurationExample() {
  return <Press duration={900}>Aurora Studio</Press>;
}
