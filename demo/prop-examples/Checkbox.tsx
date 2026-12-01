import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';

export function ChildrenExample() {
  return (
    <Checkbox>
      <strong>Subscribe</strong>
    </Checkbox>
  );
}

export function CheckedExample() {
  const [value, setValue] = useState(true);
  return (
    <Checkbox onChange={(event) => setValue(event.target.checked)} checked={value}>
      Aurora Studio
    </Checkbox>
  );
}

export function DefaultCheckedExample() {
  return <Checkbox defaultChecked>Aurora Studio</Checkbox>;
}

export function DisabledExample() {
  return <Checkbox disabled>Aurora Studio</Checkbox>;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Checkbox onChange={(event) => setResult(String(event.target.checked))}>Aurora Studio</Checkbox>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function IndeterminateExample() {
  const [partial, setPartial] = useState(true);
  return <Checkbox indeterminate={partial} onChange={() => setPartial(false)}>Select all</Checkbox>;
}
