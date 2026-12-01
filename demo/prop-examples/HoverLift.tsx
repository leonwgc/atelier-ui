import { HoverLift } from '../../src/entries/hover-lift';

export function ChildrenExample() {
  return (
    <HoverLift>
      <strong>Aurora Studio</strong>
    </HoverLift>
  );
}

export function DurationExample() {
  return <HoverLift duration={900}>Aurora Studio</HoverLift>;
}

export function LiftExample() {
  return <HoverLift lift={16}>Aurora Studio</HoverLift>;
}
