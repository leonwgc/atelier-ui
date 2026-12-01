import { useState } from 'react';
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
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        once
      </label>
      <div style={{ height: 140, overflowY: 'auto' }}>
        <div style={{ height: 160 }}>↓</div>
        <ScrollReveal once={enabled}>Aurora Studio</ScrollReveal>
        <div style={{ height: 160 }} />
      </div>
    </>
  );
}
