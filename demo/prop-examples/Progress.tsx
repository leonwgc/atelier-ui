import { useState } from 'react';
import { Progress } from '../../src/entries/progress';

export function PercentExample() {
  return <Progress percent={82} />;
}

export function StatusExample() {
  const choices = ['success', 'normal', 'active', 'exception'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Progress percent={65} status={choices[choice]} />
    </>
  );
}

export function ShowInfoExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showInfo
      </label>
      <Progress percent={65} showInfo={enabled} />
    </>
  );
}

export function StrokeColorExample() {
  return <Progress percent={65} strokeColor="#27816a" />;
}

export function LabelExample() {
  return <Progress percent={65} label="Build progress" />;
}
