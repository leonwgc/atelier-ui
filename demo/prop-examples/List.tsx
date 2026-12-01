import { useState } from 'react';
import { List } from '../../src/entries/list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: `Studio ${index + 1}` }));

export function DataSourceExample() {
  return <List dataSource={projects.slice(0, 6)} renderItem={(project) => project.name} height={160} />;
}

export function RenderItemExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project, index) => (
        <strong>
          {index + 1}. {project.name}
        </strong>
      )}
      height={160}
    />
  );
}

export function RowKeyExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      rowKey={(project) => project.id}
    />
  );
}

export function HeaderExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      header={<strong>Projects</strong>}
    />
  );
}

export function FooterExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      footer={<small>Aurora Studio</small>}
    />
  );
}

export function BorderedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        bordered
      </label>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} bordered={enabled} />
    </>
  );
}

export function SplitExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        split
      </label>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} split={enabled} />
    </>
  );
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <List
        dataSource={projects}
        renderItem={(project) => project.name}
        height={160}
        size={choices[choice]}
      />
    </>
  );
}

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
      <List dataSource={projects} renderItem={(project) => project.name} height={160} loading={enabled} />
    </>
  );
}

export function LoadingRowsExample() {
  return (
    <List dataSource={projects} renderItem={(project) => project.name} height={160} loading loadingRows={4} />
  );
}

export function EmptyTextExample() {
  return (
    <List
      dataSource={projects.slice(0, 0)}
      renderItem={(project) => project.name}
      height={160}
      emptyText="No projects"
    />
  );
}

export function GridExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      grid={{ column: 3, gutter: 12 }}
    />
  );
}

export function PaginationExample() {
  return (
    <List
      dataSource={projects}
      renderItem={(project) => project.name}
      height={160}
      pagination={{ pageSize: 3 }}
    />
  );
}

export function OnEndReachedExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <List
        dataSource={projects}
        renderItem={(project) => project.name}
        height={160}
        onEndReached={() => setResult('onEndReached')}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function HeightExample() {
  return <List dataSource={projects} renderItem={(project) => project.name} height={96} />;
}
