import { useState } from 'react';
import { Table, type TableChange } from '../../src/entries/table';
import { useDemoLocale } from '../locale';
import { useProjectTableData } from './ProjectTableData';

export default function ServerProjectTable() {
  const { t: dt } = useDemoLocale();
  const { projects, columns } = useProjectTableData();
  const [request, setRequest] = useState<TableChange>({ page: 1, pageSize: 4, filters: {} });
  const { page, pageSize, filters, sort } = request;
  const matching = projects.filter(project => !filters.status || project.status === filters.status);
  if (sort && (sort.key === 'name' || sort.key === 'updated')) {
    const key = sort.key;
    matching.sort((a, b) => a[key].localeCompare(b[key], undefined, { numeric: true }) * (sort.direction === 'asc' ? 1 : -1));
  }
  const start = (page - 1) * pageSize;
  return <>
    <div className="server-table-toolbar">
      <span>{dt("服务端数据模拟 · 每页 {0} 条", { 0: pageSize })}</span>
      <span>{dt("当前请求页：")}<b>{page}</b></span>
    </div>
    <Table mode="server" rowKey="id" columns={columns} dataSource={matching.slice(start, start + pageSize)}
      currentPage={page} total={matching.length} pageSize={pageSize} pageSizeOptions={[4, 8, 16]} onChange={setRequest} />
  </>;
}
