import type { TableColumn } from '../../src/entries/table';
import { Tag } from '../../src/entries/tag';
import { useDemoLocale } from '../locale';

type Project = { id: string; name: string; owner: string; status: 'active' | 'review' | 'done'; updated: string; members: number };

export function useProjectTableData() {
  const { t: dt } = useDemoLocale();
  const projects: Project[] = [
    { id: 'p-01', name: dt('品牌视觉升级'), owner: dt('林知夏'), status: 'active', updated: dt('3 分钟前'), members: 8 },
    { id: 'p-02', name: dt('移动端体验优化'), owner: dt('陈一川'), status: 'review', updated: dt('28 分钟前'), members: 5 },
    { id: 'p-03', name: dt('秋季产品发布'), owner: dt('周禾'), status: 'done', updated: dt('昨天'), members: 12 },
    { id: 'p-04', name: dt('客户洞察研究'), owner: dt('许安然'), status: 'active', updated: dt('昨天'), members: 4 },
    { id: 'p-05', name: dt('设计系统 2.0'), owner: dt('顾清'), status: 'review', updated: dt('2 天前'), members: 9 },
    { id: 'p-06', name: dt('增长落地页'), owner: dt('沈星野'), status: 'done', updated: dt('3 天前'), members: 3 },
    { id: 'p-07', name: dt('合作伙伴门户'), owner: dt('白予'), status: 'active', updated: dt('4 天前'), members: 7 },
    { id: 'p-08', name: dt('数据看板改版'), owner: dt('叶知秋'), status: 'done', updated: dt('上周'), members: 6 },
    { id: 'p-09', name: dt('帮助中心重构'), owner: dt('唐木'), status: 'review', updated: dt('上周'), members: 4 },
  ];
  const labels = { active: dt('进行中'), review: dt('评审中'), done: dt('已完成') };
  const colors = { active: 'success', review: 'warning', done: 'primary' } as const;
  const columns: TableColumn<Project>[] = [
    { key: 'name', title: dt('项目名称'), dataIndex: 'name', sorter: true, render: value => <span className="project-cell"><i className="project-cell__icon">✳</i><b>{String(value)}</b></span> },
    { key: 'owner', title: dt('负责人'), dataIndex: 'owner' },
    { key: 'status', title: dt('状态'), dataIndex: 'status', filters: Object.entries(labels).map(([value, label]) => ({ value, label })),
      render: (_, record) => <Tag className="project-status" variant={colors[record.status]}>{labels[record.status]}</Tag> },
    { key: 'members', title: dt('成员'), dataIndex: 'members', align: 'center' },
    { key: 'updated', title: dt('最近更新'), dataIndex: 'updated', sorter: true },
  ];
  return { projects, columns };
}
