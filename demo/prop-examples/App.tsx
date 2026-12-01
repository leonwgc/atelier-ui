import { App } from '../../src/entries/app';
import { Button } from '../../src/entries/button';

function SaveButton() {
  const { message } = App.useApp();
  return <Button onClick={() => message.success('Saved')}>Save</Button>;
}

export function ChildrenExample() {
  return <App><SaveButton /></App>;
}

export function ComponentExample() {
  return <App component={false}><SaveButton /></App>;
}

export function MessageExample() {
  return <App message={{ duration: 1200 }}><SaveButton /></App>;
}

function NotifyButton() {
  const { notification } = App.useApp();
  return <Button onClick={() => notification.info({ title: 'Build complete' })}>Show notification</Button>;
}

export function NotificationExample() {
  return <App notification={{ placement: 'bottom-left', duration: 5000 }}><NotifyButton /></App>;
}
