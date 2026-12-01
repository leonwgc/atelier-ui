import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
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
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        pauseOnHover
      </Checkbox>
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        gradient
      </Checkbox>
      <Marquee gradient={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Marquee>
    </>
  );
}
