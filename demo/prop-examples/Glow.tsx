import { Glow } from '../../src/entries/glow';

export function ChildrenExample() {
  return (
    <Glow>
      <strong>Aurora Studio</strong>
    </Glow>
  );
}

export function DurationExample() {
  return <Glow duration={900}>Aurora Studio</Glow>;
}

export function ColorExample() {
  return <Glow color="#27816a">Aurora Studio</Glow>;
}
