import { useState } from 'react';
import { TypingAnimation } from '../../src/entries/typing-animation';

export function WordsExample() {
  return <TypingAnimation words={['Design', 'Review', 'Publish']} />;
}

export function TypeSpeedExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} typeSpeed={180} />;
}

export function DeleteSpeedExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} pauseDuration={200} deleteSpeed={120} />;
}

export function PauseDurationExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} pauseDuration={300} />;
}

export function LoopExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loop
      </label>
      <TypingAnimation words={['Aurora', 'Orion', 'Vega']} loop={enabled} />
    </>
  );
}

export function CursorExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        cursor
      </label>
      <TypingAnimation words={['Aurora', 'Orion', 'Vega']} cursor={enabled} />
    </>
  );
}
