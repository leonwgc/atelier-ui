import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Progress } from '../../src/entries/progress';

export function PercentExample() {
  return <Progress percent={82} />;
}

export function StatusExample() {
  const choices = ['success', 'normal', 'active', 'exception'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Progress percent={65} status={choices[choice]} />
    </>
  );
}

export function ShowInfoExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showInfo
      </Checkbox>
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

export function TypeExample() {
  const shapes = ['circle', 'dashboard', 'line'] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select size="sm" label="type" className="prop-demo__choice" value={String(index)}
      options={shapes.map((label, i) => ({ label, value: String(i) }))} onChange={value => setIndex(Number(value))} />
    <Progress percent={72} type={shapes[index]} />
  </>;
}
