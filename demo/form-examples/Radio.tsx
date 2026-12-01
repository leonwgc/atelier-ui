import { useState } from 'react';
import { RadioGroup } from '../../src/entries/radio';
import { useDemoLocale } from '../locale';

export default function WorkspaceRole() {
  const { t: dt } = useDemoLocale();
  const [role, setRole] = useState('member');
  return <div className="selection-block">
    <strong>{dt('工作区角色')}</strong>
    <RadioGroup aria-label={dt('工作区角色')} name="role" value={role} onChange={setRole} options={[
      { label: dt('管理员'), value: 'admin' },
      { label: dt('成员'), value: 'member' },
      { label: dt('访客'), value: 'guest', disabled: true },
    ]} />
  </div>;
}
