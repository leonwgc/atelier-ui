import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { Masonry } from '../../src/entries/masonry';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: `Studio ${index + 1}` }));

export function ItemsExample() {
  return <Masonry items={projects.slice(0, 6)} renderItem={(project) => project.name} columns={3} />;
}

export function DataSourceExample() {
  return <Masonry renderItem={(project) => project.name} columns={3} dataSource={projects.slice(0, 6)} />;
}

export function RenderItemExample() {
  return (
    <Masonry
      items={projects}
      renderItem={(project, index) => (
        <strong>
          {index + 1}. {project.name}
        </strong>
      )}
      columns={3}
    />
  );
}

export function ItemKeyExample() {
  return (
    <Masonry
      items={projects}
      renderItem={(project) => project.name}
      columns={3}
      itemKey={(project) => project.id}
    />
  );
}

export function ChildrenExample() {
  return (
    <Masonry columns={3}>
      <>
        <article>Aurora</article>
        <article>Orion</article>
        <article>Vega</article>
      </>
    </Masonry>
  );
}

export function ColumnsExample() {
  return <Masonry items={projects} renderItem={(project) => project.name} columns={2} />;
}

export function GapExample() {
  return <Masonry items={projects} renderItem={(project) => project.name} columns={3} gap={24} />;
}

export function SequentialExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        sequential
      </Checkbox>
      <Masonry items={projects} renderItem={(project) => project.name} columns={3} sequential={enabled} />
    </>
  );
}

export function OnLayoutExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Masonry
        items={projects}
        renderItem={(project) => project.name}
        columns={3}
        onLayout={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
