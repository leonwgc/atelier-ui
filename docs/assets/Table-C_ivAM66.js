import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{Nt as i}from"./index-Ccf7y596.js";var a=e(),o=t(),s=[{key:`aurora`,title:`Aurora`},{key:`orion`,title:`Orion`},{key:`vega`,title:`Vega`}],c=[{key:`title`,title:`Project`,dataIndex:`title`,sorter:!0}];function l(){return(0,o.jsx)(i,{rowKey:`key`,dataSource:[{key:`aurora`,team:`Design`,project:`Aurora`},{key:`vega`,team:`Design`,project:`Vega`},{key:`orion`,team:`Engineering`,project:`Orion`}],columns:[{key:`workspace`,title:`Workspace`,children:[{key:`team`,title:`Team`,dataIndex:`team`,onCell:(e,t)=>({rowSpan:[2,0,1][t]})},{key:`project`,title:`Project`,dataIndex:`project`}]}]})}function u(){return(0,o.jsx)(i,{dataSource:s.slice(0,2),columns:c,rowKey:`key`,pageSize:2})}function d(){return(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:e=>e.key,pageSize:2})}function f(){let[e,t]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:e,onChange:e=>t(e.target.checked),children:`loading`}),(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2,loading:e})]})}function p(){return(0,o.jsx)(i,{dataSource:[],columns:c,rowKey:`key`,pageSize:2,emptyText:`No projects`})}function m(){let[e,t]=(0,a.useState)(1),r=[`server`,`client`],[l,u]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`mode`,size:`sm`,options:r.map((e,t)=>({label:String(e),value:String(t)})),value:String(l),onChange:e=>u(Number(e))}),(0,o.jsx)(i,{dataSource:s.slice(e-1,e),columns:c,rowKey:`key`,pageSize:1,mode:r[l],total:s.length,currentPage:e,onChange:e=>t(e.page)})]})}function h(){return(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2})}function g(){let[e,t]=(0,a.useState)(2);return(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2,onChange:e=>t(e.page),currentPage:e})}function _(){let[e,t]=(0,a.useState)(1);return(0,o.jsx)(i,{dataSource:s.slice(e-1,e),columns:c,rowKey:`key`,pageSize:1,mode:`server`,total:s.length,currentPage:e,onChange:e=>t(e.page)})}function v(){return(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2,pageSizeOptions:[2,5,10]})}function y(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function b(){let[e,t]=(0,a.useState)([]);return(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2,rowSelection:{selectedRowKeys:e,onChange:t}})}function x(){return(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2,expandable:{expandedRowRender:e=>(0,o.jsxs)(`p`,{children:[e.title,` · Studio`]})}})}function S(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,o.jsx)(i,{dataSource:s,columns:c,rowKey:`key`,pageSize:2,className:`studio-accent`})]})}function C(){let e=Array.from({length:20},(e,t)=>({key:String(t),title:`Project `+(t+1)}));return(0,o.jsx)(i,{columns:c,dataSource:e,rowKey:`key`,pageSize:20,scrollHeight:160})}function w(){let e=Array.from({length:2e3},(e,t)=>({key:String(t),title:`Project `+(t+1)}));return(0,o.jsx)(i,{columns:c,rowKey:`key`,dataSource:e,virtual:{rowHeight:40},scrollHeight:240,pageSize:2e3,pageSizeOptions:[2e3]})}var T=[{prop:`columns`,Demo:l,code:`import { Table } from 'atelier-ui/table';

export default function ColumnsExample() {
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
}`},{prop:`dataSource`,Demo:u,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function DataSourceExample() {
  return <Table dataSource={projects.slice(0, 2)} columns={columns} rowKey="key" pageSize={2} />;
}`},{prop:`rowKey`,Demo:d,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function RowKeyExample() {
  return <Table dataSource={projects} columns={columns} rowKey={(project) => project.key} pageSize={2} />;
}`},{prop:`loading`,Demo:f,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loading
      </Checkbox>
      <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} loading={enabled} />
    </>
  );
}`},{prop:`emptyText`,Demo:p,code:`import { Table } from 'atelier-ui/table';

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function EmptyTextExample() {
  return <Table dataSource={[]} columns={columns} rowKey="key" pageSize={2} emptyText="No projects" />;
}`},{prop:`mode`,Demo:m,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function ModeExample() {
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
}`},{prop:`pageSize`,Demo:h,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function PageSizeExample() {
  return <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} />;
}`},{prop:`currentPage`,Demo:g,code:`import { useState } from 'react';
import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function CurrentPageExample() {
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
}`},{prop:`total`,Demo:_,code:`import { useState } from 'react';
import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function TotalExample() {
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
}`},{prop:`pageSizeOptions`,Demo:v,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function PageSizeOptionsExample() {
  return (
    <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} pageSizeOptions={[2, 5, 10]} />
  );
}`},{prop:`onChange`,Demo:y,code:`import { useState } from 'react';
import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function OnChangeExample() {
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
}`},{prop:`rowSelection`,Demo:b,code:`import { useState, type Key } from 'react';
import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function RowSelectionExample() {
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
}`},{prop:`expandable`,Demo:x,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function ExpandableExample() {
  return (
    <Table
      dataSource={projects}
      columns={columns}
      rowKey="key"
      pageSize={2}
      expandable={{ expandedRowRender: (project) => <p>{project.title} · Studio</p> }}
    />
  );
}`},{prop:`className`,Demo:S,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} className="studio-accent" />
    </>
  );
}`},{prop:`scrollHeight`,Demo:C,code:`import { Table } from 'atelier-ui/table';

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function ScrollHeightExample() {
  const rows = Array.from({ length: 20 }, (_, i) => ({ key: String(i), title: 'Project ' + (i + 1) }));
  return <Table columns={columns} dataSource={rows} rowKey="key" pageSize={20} scrollHeight={160} />;
}`},{prop:`virtual`,Demo:w,code:`import { Table } from 'atelier-ui/table';

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function VirtualExample() {
  const rows = Array.from({ length: 2000 }, (_, index) => ({ key: String(index), title: 'Project ' + (index + 1) }));
  return <Table columns={columns} rowKey="key" dataSource={rows} virtual={{ rowHeight: 40 }}
    scrollHeight={240} pageSize={2000} pageSizeOptions={[2000]} />;
}`}];export{T as default};