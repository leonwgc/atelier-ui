import { useState, type Key } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Table } from '../../src/entries/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export function ColumnsExample() {
  const rows = [
    { key: 'aurora', team: 'Design', project: 'Aurora' },
    { key: 'vega', team: 'Design', project: 'Vega' },
    { key: 'orion', team: 'Engineering', project: 'Orion' },
  ];
  return <Table rowKey="key" dataSource={rows} columns={[{
    key: 'workspace', title: 'Workspace', children: [
      { key: 'team', title: 'Team', dataIndex: 'team', onCell: (_, i) => ({ rowSpan: [2, 0, 1][i] }) },
      { key: 'project', title: 'Project', dataIndex: 'project' },
    ],
  }]} />;
}

export function DataSourceExample() {
  return <Table dataSource={projects.slice(0, 2)} columns={columns} rowKey="key" pageSize={2} />;
}

export function RowKeyExample() {
  return <Table dataSource={projects} columns={columns} rowKey={(project) => project.key} pageSize={2} />;
}

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} loading={enabled} />
    </>
  );
}

export function EmptyTextExample() {
  return <Table dataSource={[]} columns={columns} rowKey="key" pageSize={2} emptyText="No projects" />;
}

export function ModeExample() {
  const [page, setPage] = useState(1);
  const choices = ['server', 'client'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="mode"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Table
        dataSource={projects.slice(page - 1, page)}
        columns={columns}
        rowKey="key"
        pageSize={1}
        mode={choices[choice]}
        total={projects.length}
        currentPage={page}
        onChange={(change) => setPage(change.page)}
      />
    </>
  );
}

export function PageSizeExample() {
  return <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} />;
}

export function CurrentPageExample() {
  const [value, setValue] = useState(2);
  return (
    <Table
      dataSource={projects}
      columns={columns}
      rowKey="key"
      pageSize={2}
      onChange={(change) => setValue(change.page)}
      currentPage={value}
    />
  );
}

export function TotalExample() {
  const [page, setPage] = useState(1);
  return (
    <Table
      dataSource={projects.slice(page - 1, page)}
      columns={columns}
      rowKey="key"
      pageSize={1}
      mode="server"
      total={projects.length}
      currentPage={page}
      onChange={(change) => setPage(change.page)}
    />
  );
}

export function PageSizeOptionsExample() {
  return (
    <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} pageSizeOptions={[2, 5, 10]} />
  );
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Table
        dataSource={projects}
        columns={columns}
        rowKey="key"
        pageSize={2}
        onChange={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function RowSelectionExample() {
  const [keys, setKeys] = useState<Key[]>([]);
  return (
    <Table
      dataSource={projects}
      columns={columns}
      rowKey="key"
      pageSize={2}
      rowSelection={{ selectedRowKeys: keys, onChange: setKeys }}
    />
  );
}

export function ExpandableExample() {
  return (
    <Table
      dataSource={projects}
      columns={columns}
      rowKey="key"
      pageSize={2}
      expandable={{ expandedRowRender: (project) => <p>{project.title} · Studio</p> }}
    />
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} className="studio-accent" />
    </>
  );
}

export function ScrollHeightExample() {
  const rows = Array.from({ length: 20 }, (_, i) => ({ key: String(i), title: 'Project ' + (i + 1) }));
  return <Table columns={columns} dataSource={rows} rowKey="key" pageSize={20} scrollHeight={160} />;
}

export function VirtualExample() {
  const rows = Array.from({ length: 2000 }, (_, index) => ({ key: String(index), title: 'Project ' + (index + 1) }));
  return <Table columns={columns} rowKey="key" dataSource={rows} virtual={{ rowHeight: 40 }}
    scrollHeight={240} pageSize={2000} pageSizeOptions={[2000]} />;
}
