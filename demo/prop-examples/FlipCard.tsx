import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { FlipCard } from '../../src/entries/flip-card';

export function FrontExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <FlipCard front={<strong>Aurora</strong>} back="Orion" flipped={shown} />
    </>
  );
}

export function BackExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <FlipCard front="Aurora" back={<strong>Orion</strong>} flipped={shown} />
    </>
  );
}

export function FlippedExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <FlipCard front="Aurora" back="Orion" flipped={shown} />
    </>
  );
}

export function DirectionExample() {
  const [shown, setShown] = useState(true);
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FlipCard front="Aurora" back="Orion" flipped={shown} direction={choices[choice]} />
    </>
  );
}
