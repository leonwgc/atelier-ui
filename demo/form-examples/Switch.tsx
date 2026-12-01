import { useState } from 'react';
import { Switch } from '../../src/entries/switch';
import { useDemoLocale } from '../locale';

export default function ProductUpdates() {
  const { t: dt } = useDemoLocale();
  const [enabled, setEnabled] = useState(true);
  return <div className="switch-row">
    <strong>{dt('开启产品更新')}</strong>
    <Switch aria-label={dt('开启产品更新')} checked={enabled} onChange={event => setEnabled(event.target.checked)}
      checkedChildren={dt('开')} unCheckedChildren={dt('关')} />
  </div>;
}
