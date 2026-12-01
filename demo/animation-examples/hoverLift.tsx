import { Tag } from '../../src/entries/tag';
import { Card } from '../../src/entries/card';
import { useDemoLocale } from '../locale';
import { HoverLift } from '../../src/entries/hover-lift';
import './styles.css';

export default function Example() {
  const { t: dt } = useDemoLocale();

  return (
    <div className="animation-demo">
      <p className="animation-demo__hint">{dt("鼠标移入卡片观察抬升，移出后恢复")}</p>
      <div className="animation-demo__stage">
        <HoverLift lift={12} duration={350} className="animation-demo__effect">
          <Card className="animation-demo__card">
            <Tag variant="primary">ATELIER UI</Tag>
            <strong>{dt("探索最新项目")}</strong>
            <p>{dt("将鼠标移到卡片上，卡片会向上抬起。")}</p>
          </Card>
        </HoverLift>
      </div>
    </div>
  );
}
