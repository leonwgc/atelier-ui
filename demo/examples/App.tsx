import { App } from '../../src/entries/app';
import { Button } from '../../src/entries/button';
import { Space } from '../../src/entries/space';
import { useDemoLocale } from '../locale';

function FeedbackActions() {
  const { t: dt } = useDemoLocale();
  const { message, notification, modal } = App.useApp();
  return <Space wrap>
    <Button onClick={() => message.success(dt('已保存'))}>Message</Button>
    <Button onClick={() => notification.info({ title: dt('项目更新') })}>Notification</Button>
    <Button onClick={() => modal.confirm({ title: dt('确认操作') })}>Modal.confirm</Button>
  </Space>;
}

export default function WorkspaceFeedback() {
  return <App><FeedbackActions /></App>;
}
