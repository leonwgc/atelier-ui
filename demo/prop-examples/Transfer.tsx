import { useState } from 'react';
import { Transfer } from '../../src/entries/transfer';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

export function DataSourceExample() {
  return <Transfer dataSource={projects.slice(0, 2)} />;
}

export function TargetKeysExample() {
  const [value, setValue] = useState(['orion']);
  return <Transfer dataSource={projects} onChange={setValue} targetKeys={value} />;
}

export function DefaultTargetKeysExample() {
  return <Transfer dataSource={projects} defaultTargetKeys={['orion']} />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Transfer dataSource={projects} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function SelectedKeysExample() {
  const [value, setValue] = useState(['orion']);
  return (
    <Transfer
      dataSource={projects}
      onSelectChange={(left, right) => setValue([...left, ...right])}
      selectedKeys={value}
    />
  );
}

export function OnSelectChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Transfer dataSource={projects} onSelectChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function TitlesExample() {
  return <Transfer dataSource={projects} titles={['Available', 'Members']} />;
}

export function OperationsExample() {
  return <Transfer dataSource={projects} operations={['Add →', '← Remove']} />;
}

export function ShowSearchExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSearch
      </label>
      <Transfer dataSource={projects} showSearch={enabled} />
    </>
  );
}

export function SearchPlaceholderExample() {
  return <Transfer dataSource={projects} showSearch searchPlaceholder="Find a project" />;
}

export function FilterOptionExample() {
  return (
    <Transfer
      dataSource={projects}
      showSearch
      filterOption={(query, project) => project.title.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}

export function RenderExample() {
  return <Transfer dataSource={projects} render={(project) => <strong>✦ {project.title}</strong>} />;
}

export function FooterExample() {
  return (
    <Transfer
      dataSource={projects}
      footer={(_direction, info) => (
        <small>
          {info.selected} / {info.total}
        </small>
      )}
    />
  );
}

export function ShowSelectAllExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSelectAll
      </label>
      <Transfer dataSource={projects} showSelectAll={enabled} />
    </>
  );
}

export function OneWayExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        oneWay
      </label>
      <Transfer dataSource={projects} oneWay={enabled} />
    </>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Transfer dataSource={projects} disabled={enabled} />
    </>
  );
}

export function ListStyleExample() {
  return <Transfer dataSource={projects} listStyle={{ minHeight: 160 }} />;
}

export function NotFoundContentExample() {
  return <Transfer dataSource={[]} notFoundContent="No matching studios" />;
}
