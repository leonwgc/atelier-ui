import { Tag } from '../../src/entries/tag';
import { Card } from '../../src/entries/card';
import { useDemoLocale } from '../locale';
import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { SlideIn } from '../../src/entries/slide-in';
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
        <SlideIn key={replay} direction="left" distance={64} duration={900}>
          <Card className="animation-demo__card">
            <Tag variant="primary">{dt("动画预览")}</Tag>
            <strong>{dt("从左侧进入视野")}</strong>
            <p>{dt("观察卡片平滑滑入，同时逐渐显示。")}</p>
          </Card>
        </SlideIn>
      </div>
    </div>
  );
}
