import { ScaleIn } from '../../src/entries/scale-in';

export function ChildrenExample() {
  return (
    <ScaleIn>
      <strong>Aurora Studio</strong>
    </ScaleIn>
  );
}

export function StartScaleExample() {
  return <ScaleIn startScale={0.5}>Aurora Studio</ScaleIn>;
}

export function DelayExample() {
  return <ScaleIn delay={700}>Aurora Studio</ScaleIn>;
}

export function DurationExample() {
  return <ScaleIn duration={900}>Aurora Studio</ScaleIn>;
}
