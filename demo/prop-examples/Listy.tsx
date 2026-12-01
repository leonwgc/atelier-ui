import { useState, useRef } from 'react';
import { Button } from '../../src/entries/button';
import { Checkbox } from '../../src/entries/checkbox';
import { Listy, type ListyRef } from '../../src/entries/listy';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: `Studio ${index + 1}` }));

export function ItemsExample() {
  return <Listy items={projects.slice(0, 6)} renderItem={(project) => project.name} height={144} />;
}

export function RenderItemExample() {
  return (
    <Listy
      items={projects}
      renderItem={(project, index) => (
        <strong>
          {index + 1}. {project.name}
        </strong>
      )}
      height={144}
    />
  );
}

export function ItemKeyExample() {
  return (
    <Listy
      items={projects}
      renderItem={(project) => project.name}
      height={144}
      itemKey={(project) => project.id}
    />
  );
}

export function HeightExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={96} />;
}

export function ItemHeightExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={144} itemHeight={52} />;
}

export function DynamicHeightExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        dynamicHeight
      </Checkbox>
      <Listy items={projects} renderItem={(project) => project.name} height={144} dynamicHeight={enabled} />
    </>
  );
}

export function OverscanExample() {
  return <Listy items={projects} renderItem={(project) => project.name} height={144} overscan={6} />;
}

export function OnEndReachedExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Listy
        items={projects}
        renderItem={(project) => project.name}
        height={144}
        onEndReached={() => setResult('onEndReached')}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function EndReachedThresholdExample() {
  const [reached, setReached] = useState(false);
  return (
    <>
      <Listy
        items={projects}
        renderItem={(project) => project.name}
        height={144}
        onEndReached={() => setReached(true)}
        endReachedThreshold={64}
      />
      <output>{reached ? 'End' : '↓'}</output>
    </>
  );
}

export function OnVisibleRangeChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Listy
        items={projects}
        renderItem={(project) => project.name}
        height={144}
        onVisibleRangeChange={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function EmptyTextExample() {
  return (
    <Listy
      items={projects.slice(0, 0)}
      renderItem={(project) => project.name}
      height={144}
      emptyText="No projects"
    />
  );
}

export function FooterExample() {
  return (
    <Listy
      items={projects}
      renderItem={(project) => project.name}
      height={144}
      footer={<small>Aurora Studio</small>}
    />
  );
}

export function SplitExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        split
      </Checkbox>
      <Listy items={projects} renderItem={(project) => project.name} height={144} split={enabled} />
    </>
  );
}

export function RefExample() {
  const list = useRef<ListyRef>(null);
  return (
    <>
      <Button type="button" onClick={() => list.current?.scrollTo(20)}>
        →
      </Button>
      <Listy items={projects} renderItem={(project) => project.name} height={144} ref={list} />
    </>
  );
}
