import { Tag } from '../../src/entries/tag';
import { Card } from '../../src/entries/card';
import { useDemoLocale } from '../locale';
import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { FlipIn } from '../../src/entries/flip-in';
import './styles.css';

export default function Example() {
  const { t: dt } = useDemoLocale();

  const [replay, setReplay] = useState(0);

  return (
    <div className="animation-demo">
      <div className="animation-demo__toolbar">
        <Button onClick={() => setReplay((value) => value + 1)}>{dt("重新播放")}</Button>
        <span className="animation-demo__hint">{dt("点击按钮可重复观察动画")}</span>
      </div>
      <div className="animation-demo__stage">
        <FlipIn key={replay} direction="y" duration={900}>
          <Card className="animation-demo__card">
            <Tag variant="primary">{dt("动画预览")}</Tag>
            <strong>{dt("新内容已准备就绪")}</strong>
            <p>{dt("观察卡片绕 Y 轴翻转并逐渐显示。")}</p>
          </Card>
        </FlipIn>
      </div>
    </div>
  );
}
