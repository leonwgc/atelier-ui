import { useState } from 'react';
import { Countdown } from '../../src/entries/statistic';

export function ValueExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} />;
}

export function FormatExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} format="mm:ss.SSS" />;
}

export function OnFinishExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const [result, setResult] = useState('');
  return (
    <>
      <Countdown value={deadline} onFinish={() => setResult('onFinish')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnChangeExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const [result, setResult] = useState('');
  return (
    <>
      <Countdown value={deadline} onChange={(remaining) => setResult(String(Math.ceil(remaining / 1000)))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function SizeExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Countdown value={deadline} size={choices[choice]} />
    </>
  );
}

export function LoadingExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
      <Countdown value={deadline} loading={enabled} />
    </>
  );
}

export function TitleExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} title="Project settings" />;
}

export function PrefixExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} prefix="≈ " />;
}

export function SuffixExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} suffix=" s" />;
}

export function ValueStyleExample() {
  const [deadline] = useState(() => Date.now() + 5000);
  return <Countdown value={deadline} valueStyle={{ color: 'rebeccapurple', fontWeight: 700 }} />;
}
