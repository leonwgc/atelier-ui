import { useState, type Key } from 'react';
import { Button } from '../../src/entries/button';
import { Table } from '../../src/entries/table';
import { useDemoLocale } from '../locale';
import { useProjectTableData } from './ProjectTableData';

export default function ProjectTable() {
  const { t: dt } = useDemoLocale();
  const { projects, columns } = useProjectTableData();
  const [selected, setSelected] = useState<Key[]>([]);
  const [loading, setLoading] = useState(false);
  return <>
    <div className="table-toolbar">
      <div><strong>{dt("所有项目")}</strong><span>{dt("共 9 个项目")}</span></div>
      <div>
        <Button onClick={() => { setLoading(true); window.setTimeout(() => setLoading(false), 850); }}>{dt("↻ 刷新数据")}</Button>
        <Button variant="primary">{dt("＋ 新建项目")}</Button>
      </div>
    </div>
    <Table rowKey="id" columns={columns} dataSource={projects} loading={loading}
      rowSelection={{ selectedRowKeys: selected, onChange: setSelected }} />
    <div className="table-selection-note">{selected.length ? dt("已选择 {0} 个项目", { 0: selected.length }) : dt("点击行首复选框，选择需要批量操作的项目")}</div>
  </>;
}
