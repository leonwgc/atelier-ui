import { Select } from '../../src/entries/select';
import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { InputSearch } from '../../src/entries/input-search';

export function OnSearchExample() {
  const [query, setQuery] = useState('');
  return <>
    <InputSearch label="Search projects" onSearch={setQuery} />
    <output aria-live="polite">{query || '—'}</output>
  </>;
}

export function ButtonLabelExample() {
  const [query, setQuery] = useState('');
  return <>
    <InputSearch label="Search projects" buttonLabel="Find" onSearch={setQuery} />
    <output aria-live="polite">{query || '—'}</output>
  </>;
}

export function LoadingExample() {
  const [loading, setLoading] = useState(false);
  return <>
    <Checkbox checked={loading} onChange={event => setLoading(event.target.checked)}>loading</Checkbox>
    <InputSearch label="Search projects" loading={loading} onSearch={() => setLoading(true)} />
  </>;
}

export function VariantExample() {
  const choices = ["outlined", "filled", "borderless", "underlined"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="variant" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <InputSearch label="Search members" variant={choices[index]} />
  </>;
}

export function ShowCountExample() {
  return <InputSearch label="Search members" showCount maxLength={32} />;
}
