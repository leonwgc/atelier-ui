import { useState } from 'react';
import { Marquee } from '../../src/entries/marquee';

export function ChildrenExample() {
  return (
    <Marquee>
      <strong>Aurora Studio</strong>
    </Marquee>
  );
}

export function DurationExample() {
  return (
    <Marquee duration={6}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Marquee>
  );
}

export function DirectionExample() {
  const choices = ['right', 'left'] as const;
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
      <Marquee direction={choices[choice]}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}

export function PauseOnHoverExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        pauseOnHover
      </label>
      <Marquee pauseOnHover={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}

export function GradientExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        gradient
      </label>
      <Marquee gradient={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}
