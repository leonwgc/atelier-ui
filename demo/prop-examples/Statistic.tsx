import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Statistic } from '../../src/entries/statistic';

export function TitleExample() {
  return <Statistic value={1284.75} title="Project settings" />;
}

export function ValueExample() {
  return <Statistic value={9248.5} />;
}

export function PrecisionExample() {
  return <Statistic value={1284.75} precision={2} />;
}

export function GroupSeparatorExample() {
  return <Statistic value={1284.75} groupSeparator=" " />;
}

export function DecimalSeparatorExample() {
  return <Statistic value={1284.75} precision={2} decimalSeparator="," />;
}

export function PrefixExample() {
  return <Statistic value={1284.75} prefix="€" />;
}

export function SuffixExample() {
  return <Statistic value={1284.75} suffix=" / mo" />;
}

export function FormatterExample() {
  return <Statistic value={1284.75} formatter={(value) => `$ ${value}`} />;
}

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <Statistic value={1284.75} loading={enabled} />
    </>
  );
}

export function ValueStyleExample() {
  return <Statistic value={1284.75} valueStyle={{ color: 'rebeccapurple', fontWeight: 700 }} />;
}

export function TrendExample() {
  const choices = ['up', 'down'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="trend"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Statistic value={1284.75} trend={choices[choice]} />
    </>
  );
}

export function TrendLabelExample() {
  return <Statistic value={1284.75} trend="up" trendLabel="+12%" />;
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Statistic value={1284.75} size={choices[choice]} />
    </>
  );
}
