import { useState, useRef } from 'react';
import { Button } from '../../src/entries/button';
import { Affix } from '../../src/entries/affix';

export function OffsetTopExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window} offsetTop={32}>
        <Button type="button">Studio</Button>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}

export function OffsetBottomExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <div style={{ height: 200 }}>↓</div>
      <Affix target={() => scrollBox.current ?? window} offsetBottom={16}>
        <Button type="button">Studio</Button>
      </Affix>
      <p>Aurora Studio</p>
    </div>
  );
}

export function TargetExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window}>
        <Button type="button">Studio</Button>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
        <p>↓</p>
        <Affix
          target={() => scrollBox.current ?? window}
          onChange={(value) => setResult(JSON.stringify(value))}
        >
          <Button type="button">Studio</Button>
        </Affix>
        <div style={{ height: 240 }}>Aurora Studio</div>
      </div>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ChildrenExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>↓</p>
      <Affix target={() => scrollBox.current ?? window}>
        <strong>Aurora Studio</strong>
      </Affix>
      <div style={{ height: 240 }}>Aurora Studio</div>
    </div>
  );
}
