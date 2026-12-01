import { Textarea } from '../../src/entries/textarea';
import { useDemoLocale } from '../locale';

export default function ProjectDescription() {
  const { t: dt } = useDemoLocale();
  return <Textarea label={dt('项目简介')} placeholder={dt('描述一下这个项目…')}
    rows={4} hint={dt('简单介绍项目目标和团队协作方式')} />;
}
