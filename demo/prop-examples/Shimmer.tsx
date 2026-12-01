import { Shimmer } from '../../src/entries/shimmer';

export function ChildrenExample() {
  return (
    <Shimmer>
      <strong>Aurora Studio</strong>
    </Shimmer>
  );
}

export function DurationExample() {
  return <Shimmer duration={900}>Aurora Studio</Shimmer>;
}

export function HighlightExample() {
  return <Shimmer highlight="#dbc9ff">Aurora Studio</Shimmer>;
}
