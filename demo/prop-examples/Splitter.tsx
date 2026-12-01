import { useState } from 'react';
import { Splitter, SplitterPanel } from '../../src/entries/splitter';

export function LayoutExample() {
  const choices = ['vertical', 'horizontal'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        layout{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        lazy
      </label>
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
