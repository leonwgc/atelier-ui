import { BlurFade } from '../../src/entries/blur-fade';

export function ChildrenExample() {
  return (
    <BlurFade>
      <strong>Aurora Studio</strong>
    </BlurFade>
  );
}

export function DelayExample() {
  return <BlurFade delay={700}>Aurora Studio</BlurFade>;
}

export function DurationExample() {
  return <BlurFade duration={900}>Aurora Studio</BlurFade>;
}

export function BlurExample() {
  return <BlurFade blur={16}>Aurora Studio</BlurFade>;
}

export function OffsetYExample() {
  return <BlurFade offsetY={28}>Aurora Studio</BlurFade>;
}
