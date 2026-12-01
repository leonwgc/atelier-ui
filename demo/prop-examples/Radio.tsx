import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Radio } from '../../src/entries/radio';

export function ChildrenExample() {
  return (
    <Radio>
      <strong>Aurora Studio</strong>
    </Radio>
  );
}

export function CheckedExample() {
  const [value, setValue] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setValue(false)}>
        Reset
      </Button>
      <Radio onChange={(event) => setValue(event.target.checked)} checked={value}>
        Aurora Studio
      </Radio>
    </>
  );
}

export function DefaultCheckedExample() {
  return <Radio defaultChecked>Aurora Studio</Radio>;
}

export function DisabledExample() {
  return <Radio disabled>Aurora Studio</Radio>;
}

export function NameExample() {
  return (
    <>
      <Radio name="studio">Aurora Studio</Radio>
      <Radio name="studio">Orion</Radio>
    </>
  );
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Radio onChange={(event) => setResult(String(event.target.checked))}>Aurora Studio</Radio>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
