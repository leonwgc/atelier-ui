import { useState } from 'react';
import { FlipCard } from '../../src/entries/flip-card';

export function FrontExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <FlipCard front={<strong>Aurora</strong>} back="Orion" flipped={shown} />
    </>
  );
}

export function BackExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
      <FlipCard front="Aurora" back={<strong>Orion</strong>} flipped={shown} />
    </>
  );
}

export function FlippedExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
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
      <button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </button>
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
      <FlipCard front="Aurora" back="Orion" flipped={shown} direction={choices[choice]} />
    </>
  );
}
