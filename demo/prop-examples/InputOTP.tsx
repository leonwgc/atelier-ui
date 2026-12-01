import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { InputOTP } from '../../src/entries/input-otp';

export function LengthExample() {
  return <InputOTP ariaLabel="PIN" length={4} />;
}

export function ValueExample() {
  const [value, setValue] = useState('24');
  return <InputOTP ariaLabel="PIN" onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <InputOTP ariaLabel="PIN" defaultValue="24" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputOTP ariaLabel="PIN" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <InputOTP ariaLabel="PIN" length={3} onComplete={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <InputOTP ariaLabel="PIN" disabled={enabled} />
    </>
  );
}

export function AutoFocusExample() {
  return <InputOTP ariaLabel="PIN" autoFocus />;
}

export function AriaLabelExample() {
  return <InputOTP ariaLabel="Workspace verification code" />;
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <InputOTP ariaLabel="PIN" className="studio-accent" />
    </>
  );
}
