import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { ScrollReveal } from '../../src/entries/scroll-reveal';

export function ChildrenExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal>
        <strong>Aurora Studio</strong>
      </ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}

export function DirectionExample() {
  const choices = ['right', 'left', 'up', 'down'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <div style={{ height: 140, overflowY: 'auto' }}>
        <div style={{ height: 160 }}>↓</div>
        <ScrollReveal direction={choices[choice]}>Aurora Studio</ScrollReveal>
        <div style={{ height: 160 }} />
      </div>
    </>
  );
}

export function DistanceExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal distance={60}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}

export function DelayExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal delay={700}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}

export function DurationExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal duration={900}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}

export function ThresholdExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal threshold={0.8}>Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}

export function RootMarginExample() {
  return (
    <div style={{ height: 140, overflowY: 'auto' }}>
      <div style={{ height: 160 }}>↓</div>
      <ScrollReveal rootMargin="-30px">Aurora Studio</ScrollReveal>
      <div style={{ height: 160 }} />
    </div>
  );
}

export function OnceExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        once
      </Checkbox>
      <div style={{ height: 140, overflowY: 'auto' }}>
        <div style={{ height: 160 }}>↓</div>
        <ScrollReveal once={enabled}>Aurora Studio</ScrollReveal>
        <div style={{ height: 160 }} />
      </div>
    </>
  );
}
