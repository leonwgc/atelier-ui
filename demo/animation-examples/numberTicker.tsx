import { Tag } from '../../src/entries/tag';
import { Card } from '../../src/entries/card';
import { useDemoLocale } from '../locale';
import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { NumberTicker } from '../../src/entries/number-ticker';
import './styles.css';

export default function Example() {
  const { t: dt } = useDemoLocale();

  const [replay, setReplay] = useState(0);
  const [revenue, setRevenue] = useState(12840);

  return (
    <div className="animation-demo">
      <div className="animation-demo__toolbar">
        <Button onClick={() => setReplay((value) => value + 1)}>{dt("重新计数")}</Button>
        <Button variant="tertiary" onClick={() => setRevenue((value) => value === 12840 ? 24680 : 12840)}>
          {dt("切换目标数值")}</Button>
      </div>
      <Card className="animation-demo__card">
        <span className="animation-demo__hint">{dt("本月收入 · 从 0 开始递增")}</span>
        <NumberTicker key={replay} value={revenue} duration={1800} prefix="¥" className="animation-demo__number" />
        <Tag variant="primary">{dt("目标")}{revenue.toLocaleString('zh-CN')}</Tag>
      </Card>
    </div>
  );
}
