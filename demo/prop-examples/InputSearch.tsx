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
