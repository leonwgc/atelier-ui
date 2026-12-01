import { FadeIn } from '../../src/entries/fade-in';

export function ChildrenExample() {
  return (
    <FadeIn>
      <strong>Aurora Studio</strong>
    </FadeIn>
  );
}

export function DelayExample() {
  return <FadeIn delay={700}>Aurora Studio</FadeIn>;
}

export function DurationExample() {
  return <FadeIn duration={900}>Aurora Studio</FadeIn>;
}
