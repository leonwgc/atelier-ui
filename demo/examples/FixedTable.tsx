import { Table } from '../../src/entries/table';
import { useDemoLocale } from '../locale';
import { useProjectTableData } from './ProjectTableData';

export default function FixedTable() {
  const { t: dt } = useDemoLocale();
  const { projects, columns } = useProjectTableData();
  const fixedColumns = columns.map((column, index) => ({
    ...column,
    width: index === 0 ? 180 : 220,
    fixed: index === 0 ? 'left' as const : index === columns.length - 1 ? 'right' as const : undefined,
  }));
  return <Table rowKey="id" columns={fixedColumns} dataSource={projects.slice(0, 3)}
    expandable={{ expandedRowRender: record => dt("{0} 由 {1} 负责，共 {2} 位成员。", { 0: record.name, 1: record.owner, 2: record.members }) }} />;
}
