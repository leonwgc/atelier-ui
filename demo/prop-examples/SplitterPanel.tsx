import { useState } from 'react';
import { SplitterPanel, Splitter } from '../../src/entries/splitter';

export function SizeExample() {
  return (
    <Splitter>
      <SplitterPanel size="35%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}

export function DefaultSizeExample() {
  return (
    <Splitter>
      <SplitterPanel defaultSize="30%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}

export function MinExample() {
  return (
    <Splitter>
      <SplitterPanel min="30%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}

export function MaxExample() {
  return (
    <Splitter>
      <SplitterPanel max="65%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}

export function ResizableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        resizable
      </label>
      <Splitter>
        <SplitterPanel resizable={enabled}>Aurora Studio</SplitterPanel>
        <SplitterPanel>Orion</SplitterPanel>
      </Splitter>
    </>
  );
}

export function CollapsibleExample() {
  return (
    <Splitter>
      <SplitterPanel collapsible>Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}

export function ChildrenExample() {
  return (
    <Splitter>
      <SplitterPanel>
        <strong>Aurora Studio</strong>
      </SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}
