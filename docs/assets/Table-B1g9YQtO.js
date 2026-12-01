import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Zt as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{key:`aurora`,title:`Aurora`},{key:`orion`,title:`Orion`},{key:`vega`,title:`Vega`}],o=[{key:`title`,title:`Project`,dataIndex:`title`,sorter:!0}];function s(){return(0,i.jsx)(n,{dataSource:a,columns:[...o,{key:`id`,title:`ID`,dataIndex:`key`}],rowKey:`key`,pageSize:2})}function c(){return(0,i.jsx)(n,{dataSource:a.slice(0,2),columns:o,rowKey:`key`,pageSize:2})}function l(){return(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:e=>e.key,pageSize:2})}function u(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`loading`]}),(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2,loading:e})]})}function d(){return(0,i.jsx)(n,{dataSource:[],columns:o,rowKey:`key`,pageSize:2,emptyText:`No projects`})}function f(){let[e,t]=(0,r.useState)(1),s=[`server`,`client`],[c,l]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`mode`,` `,(0,i.jsx)(`select`,{value:c,onChange:e=>l(Number(e.target.value)),children:s.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{dataSource:a.slice(e-1,e),columns:o,rowKey:`key`,pageSize:1,mode:s[c],total:a.length,currentPage:e,onChange:e=>t(e.page)})]})}function p(){return(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2})}function m(){let[e,t]=(0,r.useState)(2);return(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2,onChange:e=>t(e.page),currentPage:e})}function h(){let[e,t]=(0,r.useState)(1);return(0,i.jsx)(n,{dataSource:a.slice(e-1,e),columns:o,rowKey:`key`,pageSize:1,mode:`server`,total:a.length,currentPage:e,onChange:e=>t(e.page)})}function g(){return(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2,pageSizeOptions:[2,5,10]})}function _(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function v(){let[e,t]=(0,r.useState)([]);return(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2,rowSelection:{selectedRowKeys:e,onChange:t}})}function y(){return(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2,expandable:{expandedRowRender:e=>(0,i.jsxs)(`p`,{children:[e.title,` · Studio`]})}})}function b(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{dataSource:a,columns:o,rowKey:`key`,pageSize:2,className:`studio-accent`})]})}var x=[{prop:`columns`,Demo:s,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function ColumnsExample() {
  return (
    <Table
      dataSource={projects}
      columns={[...columns, { key: 'id', title: 'ID', dataIndex: 'key' }]}
      rowKey="key"
      pageSize={2}
    />
  );
}`},{prop:`dataSource`,Demo:c,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function DataSourceExample() {
  return <Table dataSource={projects.slice(0, 2)} columns={columns} rowKey="key" pageSize={2} />;
}`},{prop:`rowKey`,Demo:l,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function RowKeyExample() {
  return <Table dataSource={projects} columns={columns} rowKey={(project) => project.key} pageSize={2} />;
}`},{prop:`loading`,Demo:u,code:`import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        loading
      </label>
      <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} loading={enabled} />
    </>
  );
}`},{prop:`emptyText`,Demo:d,code:`import { Table } from 'atelier-ui/table';

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function EmptyTextExample() {
  return <Table dataSource={[]} columns={columns} rowKey="key" pageSize={2} emptyText="No projects" />;
}`},{prop:`mode`,Demo:f,code:`import { useState } from 'react';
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
      <label>
        mode{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
}`},{prop:`pageSize`,Demo:p,code:`import { Table } from 'atelier-ui/table';

const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];

const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];

export default function PageSizeExample() {
  return <Table dataSource={projects} columns={columns} rowKey="key" pageSize={2} />;
}`},{prop:`currentPage`,Demo:m,code:`import { useState } from 'react';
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
}`},{prop:`total`,Demo:h,code:`import { useState } from 'react';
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
}`},{prop:`pageSizeOptions`,Demo:g,code:`import { Table } from 'atelier-ui/table';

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
}`},{prop:`onChange`,Demo:_,code:`import { useState } from 'react';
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
}`},{prop:`rowSelection`,Demo:v,code:`import { useState, type Key } from 'react';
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
}`},{prop:`expandable`,Demo:y,code:`import { Table } from 'atelier-ui/table';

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
}`},{prop:`className`,Demo:b,code:`import { Table } from 'atelier-ui/table';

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
}`}];export{x as default};