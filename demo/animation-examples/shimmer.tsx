import { Tag } from '../../src/entries/tag';
import { Card } from '../../src/entries/card';
import { useDemoLocale } from '../locale';
import { Shimmer } from '../../src/entries/shimmer';
import './styles.css';

export default function Example() {
  const { t: dt } = useDemoLocale();

  return (
    <div className="animation-demo">
      <p className="animation-demo__hint">{dt("持续循环，观察从左到右的流光")}</p>
      <div className="animation-demo__stage">
        <Shimmer duration={2200} className="animation-demo__effect">
          <Card className="animation-demo__card">
            <Tag variant="primary">ATELIER UI</Tag>
            <strong>{dt("准备好迎接下一次发布")}</strong>
            <p>{dt("一道光从卡片表面扫过。")}</p>
          </Card>
        </Shimmer>
      </div>
    </div>
  );
}
