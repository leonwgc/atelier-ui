import { useState } from 'react';
import { BorderBeam } from '../../src/entries/border-beam';

export function ChildrenExample() {
  return (
    <BorderBeam>
      <strong>Aurora Studio</strong>
    </BorderBeam>
  );
}

export function ColorExample() {
  return <BorderBeam color="#27816a">Aurora Studio</BorderBeam>;
}

export function DurationExample() {
  return <BorderBeam duration={3}>Aurora Studio</BorderBeam>;
}

export function PausedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        paused
      </label>
      <BorderBeam paused={enabled}>Aurora Studio</BorderBeam>
    </>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <BorderBeam className="studio-accent">Aurora Studio</BorderBeam>
    </>
  );
}
