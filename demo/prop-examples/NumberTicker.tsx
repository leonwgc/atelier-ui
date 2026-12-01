import { NumberTicker } from '../../src/entries/number-ticker';

export function ValueExample() {
  return <NumberTicker value={2048.5} />;
}

export function StartValueExample() {
  return <NumberTicker value={128.75} startValue={100} />;
}

export function DurationExample() {
  return <NumberTicker value={128.75} duration={900} />;
}

export function DelayExample() {
  return <NumberTicker value={128.75} delay={700} />;
}

export function DecimalsExample() {
  return <NumberTicker value={128.75} decimals={2} />;
}

export function LocaleExample() {
  return <NumberTicker value={128.75} locale="en-US" />;
}

export function PrefixExample() {
  return <NumberTicker value={128.75} prefix="≈ " />;
}

export function SuffixExample() {
  return <NumberTicker value={128.75} suffix=" s" />;
}
