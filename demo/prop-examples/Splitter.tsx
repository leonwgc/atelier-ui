import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Splitter, SplitterPanel } from '../../src/entries/splitter';

export function LayoutExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="layout"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Splitter layout={choices[choice]}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
    </>
  );
}

export function OnResizeStartExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Splitter onResizeStart={(value) => setResult(JSON.stringify(value))}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnResizeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Splitter onResize={(value) => setResult(JSON.stringify(value))}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnResizeEndExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Splitter onResizeEnd={(value) => setResult(JSON.stringify(value))}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function LazyExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        lazy
      </Checkbox>
      <Splitter lazy={enabled}>
        <>
          <SplitterPanel>Aurora</SplitterPanel>
          <SplitterPanel>Orion</SplitterPanel>
        </>
      </Splitter>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Splitter>
      <strong>Aurora Studio</strong>
    </Splitter>
  );
}
